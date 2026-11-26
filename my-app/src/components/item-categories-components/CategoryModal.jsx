import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogActions,
  Box,
  Button,
  TextField,
  InputLabel,
} from '@mui/material';
import { useItemCategoriesContext } from '../../context/ItemCategoriesContext';
import { formatErrorMessage } from '../../services/client/apiService';
import { AppDialogHeader, showToast } from '../common-components';

export default function CategoryModal() {
  const {
    isModalOpen,
    modalMode,
    selectedCategory,
    closeModal,
    handleSaveCategory,
    isSaving,
  } = useItemCategoriesContext();

  const [name, setName] = useState(
    () => (modalMode === 'edit' && selectedCategory ? (selectedCategory.name || selectedCategory.categoryName || '') : '')
  );
  const [totalItems] = useState(
    () => (modalMode === 'edit' && selectedCategory?.totalItems !== undefined ? String(selectedCategory.totalItems) : '0')
  );
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    if (!name.trim()) {
      setErrorMessage('Please enter a category name');
      return;
    }

    try {
      setIsSubmitting(true);
      setErrorMessage('');
      await handleSaveCategory({
        name: name.trim(),
      });
      showToast('success', modalMode === 'edit' ? 'Category updated successfully' : 'Category created successfully');
      closeModal();
    } catch (error) {
      const msg = formatErrorMessage(error, 'Failed to save category');
      setErrorMessage(msg);
      showToast('error', msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isModalOpen) return null;

  const isPending = isSubmitting || isSaving;

  return (
    <Dialog
      key={selectedCategory?.id || 'new-category'}
      open={isModalOpen}
      onClose={closeModal}
      maxWidth={false}
      aria-labelledby="category-dialog-title"
      slotProps={{
        paper: {
          variant: 'categoryDialog',
          component: 'form',
          noValidate: true,
          onSubmit: handleSubmit,
        },
      }}
    >
      {/* Header */}
      <AppDialogHeader
        id="category-dialog-title"
        title={modalMode === 'edit' ? 'Edit Category' : 'Add New Category'}
        onClose={closeModal}
      />

      {/* Body */}
      <DialogContent>
        {/* Error Alert Banner */}
        {errorMessage && (
          <Box
            sx={{
              backgroundColor: '#fef2f2',
              border: '1px solid #fee2e2',
              borderRadius: '10px',
              padding: '10px 14px',
              color: '#dc2626',
              fontSize: '13.5px',
              fontWeight: 500,
              mb: '16px',
            }}
          >
            {errorMessage}
          </Box>
        )}

        <Box className="form-fields">
          {/* Category Name */}
          <Box>
            <InputLabel htmlFor="categoryModalName" sx={{ mb: '6px', fontWeight: 500, color: '#344054' }}>
              Category Name
            </InputLabel>
            <TextField
              id="categoryModalName"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter category name..."
              fullWidth
              size="pill"
              disabled={isPending}
              autoFocus
            />
          </Box>

          {/* Total Items (Computed read-only by the backend) */}
          <Box>
            <InputLabel htmlFor="categoryModalTotalItems" sx={{ mb: '6px', fontWeight: 500, color: '#344054' }}>
              Total Items
            </InputLabel>
            <TextField
              id="categoryModalTotalItems"
              type="number"
              value={totalItems}
              placeholder="0"
              fullWidth
              size="pill"
              disabled
              slotProps={{
                input: {
                  readOnly: true,
                },
              }}
            />
          </Box>
        </Box>
      </DialogContent>

      {/* Footer */}
      <DialogActions disableSpacing>
        <Button type="button" variant="cancel" disabled={isPending} onClick={closeModal}>
          Cancel
        </Button>
        <Button type="submit" variant="submit" disabled={isPending}>
          {isPending
            ? modalMode === 'edit'
              ? 'Updating...'
              : 'Adding...'
            : modalMode === 'edit'
              ? 'Update Category'
              : 'Add Category'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
