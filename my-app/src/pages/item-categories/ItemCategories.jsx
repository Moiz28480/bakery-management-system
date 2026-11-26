import { useState } from 'react';
import { Box, Paper } from '@mui/material';
import {
  ItemCategoriesProvider,
  useItemCategoriesContext,
} from '../../context/ItemCategoriesContext';
import { formatErrorMessage } from '../../services/client/apiService';
import ItemCategoriesActionBar from '../../components/item-categories-components/ItemCategoriesActionBar';
import ItemCategoriesTable from '../../components/item-categories-components/ItemCategoriesTable';
import ItemCategoriesPagination from '../../components/item-categories-components/ItemCategoriesPagination';
import CategoryModal from '../../components/item-categories-components/CategoryModal';
import { ConfirmDeleteDialog, showToast } from '../../components/common-components';

function ItemCategoriesContent() {
  const {
    isDeleteModalOpen,
    categoryToDelete,
    closeDeleteModal,
    handleConfirmDelete,
    isDeleting,
  } = useItemCategoriesContext();

  const [deleteError, setDeleteError] = useState('');
  const [isDeletingLocal, setIsDeletingLocal] = useState(false);

  const handleClose = () => {
    setDeleteError('');
    setIsDeletingLocal(false);
    closeDeleteModal();
  };

  const handleConfirm = async () => {
    try {
      setIsDeletingLocal(true);
      setDeleteError('');
      await handleConfirmDelete();
      setIsDeletingLocal(false);
    } catch (err) {
      setIsDeletingLocal(false);
      const msg = formatErrorMessage(err, 'Failed to delete category');
      setDeleteError(msg);
      showToast('error', msg);
    }
  };

  return (
    <Box sx={{ width: '100%', boxSizing: 'border-box' }}>
      <Paper variant="categoriesMainCard" elevation={0}>
        {/* ── Control Bar: Search Input & Add Category Action ── */}
        <ItemCategoriesActionBar />

        {/* ── Responsive Categories Data Table ── */}
        <ItemCategoriesTable />

        {/* ── Pagination Controls ── */}
        <ItemCategoriesPagination />
      </Paper>

      {/* ── Add / Edit Category Dialog Modal ── */}
      <CategoryModal />

      {/* ── Delete Confirmation Dialog Modal ── */}
      <ConfirmDeleteDialog
        open={isDeleteModalOpen}
        onClose={handleClose}
        onConfirm={handleConfirm}
        loading={isDeleting || isDeletingLocal}
        title="Delete Category"
        description={
          deleteError
            ? deleteError
            : `Are you sure you want to delete the category "${categoryToDelete?.name || ''}"? This action cannot be undone.`
        }
        confirmText="Delete Category"
        cancelText="Cancel"
      />
    </Box>
  );
}

export default function ItemCategories() {
  return (
    <ItemCategoriesProvider>
      <ItemCategoriesContent />
    </ItemCategoriesProvider>
  );
}
