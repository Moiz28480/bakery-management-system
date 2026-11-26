/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useMemo, useEffect } from 'react';
import {
  useItemCategories,
  useCreateCategory,
  useUpdateCategory,
  useDeleteCategory,
} from '../services/category/useCategoryQueries';
import { useItems } from '../services/catalog/useCatalogQueries';
import { countItemsForCategory } from '../services/catalog/categoryHelpers';

const ItemCategoriesContext = createContext(null);

export function ItemCategoriesProvider({ children }) {
  // Search query and pagination state
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  // Modal State for Add / Edit
  const [isModalOpen, setIsModalOpen] = useState(() => {
    if (typeof window !== 'undefined' && window.location.search.includes('modal=add')) return true;
    return false;
  });
  const [modalMode, setModalMode] = useState('add'); // 'add' | 'edit'
  const [selectedCategory, setSelectedCategory] = useState(null);

  // Delete Confirmation Modal State
  const [categoryToDelete, setCategoryToDelete] = useState(null);
  const isDeleteModalOpen = Boolean(categoryToDelete);

  // Query live categories from backend API with pagination and search
  const {
    data: categoriesData,
    isLoading: isCategoriesLoading,
    isError: isCategoriesError,
    error: categoriesError,
    refetch: refetchCategories,
  } = useItemCategories({
    Page: currentPage,
    PageSize: pageSize,
    Search: searchQuery.trim() || undefined,
  });

  // Query live catalog items to calculate the real, dynamic count of items in each category
  const { data: itemsData } = useItems({ PageSize: 100 });

  // Reset page to 1 when search query changes
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCurrentPage(1);
  }, [searchQuery]);

  // Mutations for Category CRUD
  const createCategoryMutation = useCreateCategory();
  const updateCategoryMutation = useUpdateCategory();
  const deleteCategoryMutation = useDeleteCategory();

  // Normalize categories and dynamically compute accurate Total Items
  const categories = useMemo(() => {
    const rawList = categoriesData?.items;
    if (!Array.isArray(rawList)) return [];

    const rawItems = itemsData?.items;
    const itemsList = Array.isArray(rawItems) ? rawItems : [];

    return rawList.map((cat) => {
      const rawId = cat.categoryId ?? cat.id;
      const formattedDate = cat.createdAt ? cat.createdAt.split('T')[0] : '-';

      const catObj = {
        id: rawId,
        categoryId: rawId,
        name: cat.categoryName || cat.name || '',
        categoryName: cat.categoryName || cat.name || '',
      };

      // Always calculate the accurate count of items actually belonging to this category
      const dynamicTotalItems = itemsData
        ? countItemsForCategory(catObj, itemsList, rawList)
        : Number(cat.totalItems ?? 0);

      return {
        id: String(rawId),
        categoryId: rawId,
        name: cat.categoryName || cat.name || '',
        categoryName: cat.categoryName || cat.name || '',
        totalItems: dynamicTotalItems,
        createdAt: formattedDate,
        rawCreatedAt: cat.createdAt,
        iconUrl: cat.iconUrl || null,
      };
    });
  }, [categoriesData, itemsData]);

  const totalCount = categoriesData?.totalCount || 0;
  const totalPages = Math.max(1, categoriesData?.totalPages || (totalCount > 0 ? Math.ceil(totalCount / pageSize) : 1));

  // Open Add Modal
  const openAddModal = () => {
    setModalMode('add');
    setSelectedCategory(null);
    setIsModalOpen(true);
  };

  // Open Edit Modal
  const openEditModal = (cat) => {
    setModalMode('edit');
    setSelectedCategory(cat);
    setIsModalOpen(true);
  };

  // Close Add/Edit Modal
  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedCategory(null);
  };

  // Add or Edit category handler
  const handleSaveCategory = async ({ name }) => {
    if (!name || !name.trim()) return;

    if (modalMode === 'edit' && selectedCategory) {
      const categoryId = selectedCategory.categoryId || selectedCategory.id;
      return updateCategoryMutation.mutateAsync({
        categoryId,
        categoryData: { categoryName: name.trim() },
      });
    } else {
      return createCategoryMutation.mutateAsync({
        categoryName: name.trim(),
      });
    }
  };

  // Delete Category Handlers
  const openDeleteModal = (cat) => {
    setCategoryToDelete(cat);
  };

  const closeDeleteModal = () => {
    setCategoryToDelete(null);
  };

  const handleConfirmDelete = async () => {
    if (categoryToDelete) {
      const categoryId = categoryToDelete.categoryId || categoryToDelete.id;
      return deleteCategoryMutation.mutateAsync(categoryId);
    }
  };

  const value = {
    // Categories data
    categories,
    filteredCategories: categories, // Already filtered by server query
    isCategoriesLoading,
    isCategoriesError,
    categoriesError,
    refetchCategories,

    // Search and pagination
    searchQuery,
    setSearchQuery,
    currentPage,
    setCurrentPage,
    totalPages,
    totalCount,
    pageSize,

    // Add / Edit Modal controls
    isModalOpen,
    modalMode,
    selectedCategory,
    openAddModal,
    openEditModal,
    closeModal,
    handleSaveCategory,
    isSaving: createCategoryMutation.isPending || updateCategoryMutation.isPending,

    // Delete Modal controls
    isDeleteModalOpen,
    categoryToDelete,
    openDeleteModal,
    closeDeleteModal,
    handleConfirmDelete,
    isDeleting: deleteCategoryMutation.isPending,
  };

  return (
    <ItemCategoriesContext.Provider value={value}>
      {children}
    </ItemCategoriesContext.Provider>
  );
}

export function useItemCategoriesContext() {
  const context = useContext(ItemCategoriesContext);
  if (!context) {
    throw new Error('useItemCategoriesContext must be used within an ItemCategoriesProvider');
  }
  return context;
}
