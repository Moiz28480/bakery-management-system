import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import ItemListGrid from '../../components/item-list-components/ItemListGrid';
import ItemModals from '../../components/item-list-components/ItemModals';
import { useItems } from '../../services/catalog/useCatalogQueries';
import { useItemCategories } from '../../services/category/useCategoryQueries';
import { getAssetUrl } from '../../services/client/createApiClient';
import baguetteImg from '../../assets/image/item-list-images/product-thumb-baguette.jpg';

export default function ItemList() {
  const [searchParams] = useSearchParams();

  // Single state managing all dialogs in the item list page (initialized from URL if present)
  const [activeModal, setActiveModal] = useState(() => {
    const modal = searchParams.get('modal');
    return modal ? { type: modal } : null;
  });

  // Direct backend queries with TanStack Query
  const { data: itemsData, isLoading: isItemsLoading } = useItems();
  const { data: categoriesData } = useItemCategories({ PageSize: 100 });

  // Normalize categories from backend schema
  const categories = useMemo(() => {
    const rawCategories = categoriesData?.categories || categoriesData?.items;
    if (!Array.isArray(rawCategories)) return [];

    return rawCategories.map((c) => {
      const catId = c.categoryId ?? c.id;
      const catName = c.categoryName ?? c.name;
      return {
        id: catId,
        categoryId: catId,
        name: catName,
        categoryName: catName,
        itemsCount: c.itemsCount ?? c.itemCount ?? 0,
        iconUrl: c.iconUrl,
      };
    });
  }, [categoriesData]);

  // Normalize items from backend schema
  const items = useMemo(() => {
    const rawList = itemsData?.items;
    if (!Array.isArray(rawList)) return [];

    return rawList.map((item) => {
      const rawId = item.itemId ?? item.id;
      const rawCode = item.itemCode || item.code || `ITM-${String(rawId).padStart(4, '0')}`;
      const rawImage = item.imageUrl ? getAssetUrl(item.imageUrl) : (item.image || baguetteImg);

      const rawType = item.itemType || item.type || item.ItemType || 'Home-made';
      const isBought = String(rawType).toLowerCase().includes('bought');
      const normalizedType = isBought ? 'Bought' : 'Home-made';
      const rawStock = item.stockQuantity ?? item.stock ?? item.quantity ?? item.inStock ?? 0;

      // Link category
      const rawCatId = item.categoryId ?? item.CategoryId;
      const rawCatName = item.categoryName || item.category;
      let matchedCat = null;
      if (rawCatId) {
        matchedCat = categories.find((c) => Number(c.categoryId ?? c.id) === Number(rawCatId));
      }
      if (!matchedCat && rawCatName) {
        matchedCat = categories.find(
          (c) => (c.name || c.categoryName || '').toLowerCase() === rawCatName.toLowerCase()
        );
      }

      const resolvedCategoryId = rawCatId ?? matchedCat?.categoryId ?? matchedCat?.id;
      const resolvedCategoryName = matchedCat?.name || rawCatName || 'General';

      return {
        ...item,
        id: rawId,
        itemId: rawId,
        code: rawCode,
        image: rawImage,
        name: item.name || item.itemName || 'Untitled Item',
        categoryId: resolvedCategoryId ? Number(resolvedCategoryId) : undefined,
        category: resolvedCategoryName,
        categoryName: resolvedCategoryName,
        price: Number(item.price || 0),
        vatRate: Number(item.vatRate || 0),
        itemType: normalizedType,
        type: normalizedType,
        stock: Number(rawStock),
        inStock: Number(rawStock),
      };
    });
  }, [itemsData, categories]);

  // Resolve target item for item-level actions (view, edit, delete, stock)
  const resolvedModal = useMemo(() => {
    if (!activeModal) return null;
    const targetItem =
      activeModal.item ||
      (activeModal.itemId && items.find((i) => Number(i.id) === Number(activeModal.itemId)));
    return { ...activeModal, item: targetItem };
  }, [activeModal, items]);

  return (
    <>
      {/* Main Item List UI (Categories, Action Bar, Grid & Cards) */}
      <ItemListGrid
        items={items}
        categories={categories}
        isLoading={isItemsLoading}
        onOpenModal={setActiveModal}
      />

      {/* Unified Modals Controller */}
      <ItemModals
        activeModal={resolvedModal}
        onClose={() => setActiveModal(null)}
        categories={categories}
      />
    </>
  );
}
