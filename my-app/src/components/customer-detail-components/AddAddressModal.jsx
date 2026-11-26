import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogActions,
  Box,
  Typography,
  Button,
  Select,
  MenuItem,
  Alert,
  CircularProgress,
} from '@mui/material';
import { useCustomerDetailContext } from '../../context/CustomerDetailContext';
import DropdownChevronIcon from '../../assets/image/svgs/dropdown-chevron.svg?react';
import { AppDialogHeader, FormField } from '../common-components';

const ADDRESS_TYPES = [
  'Billing Address',
  'Office Address',
  'Home Address',
  'Shipping Address',
];

const pillSelectStyles = {
  height: '44px',
  borderRadius: '50px',
  backgroundColor: '#ffffff',
  fontSize: '0.84375rem',
  color: '#071437',
  transition: 'border-color 0.2s ease, border-width 0.2s ease, background-color 0.2s ease',
  '& fieldset': {
    borderColor: '#e2e8f0',
    borderWidth: '1.2px',
    transition: 'border-color 0.2s ease, border-width 0.2s ease',
  },
  '&:hover': {
    backgroundColor: '#fffdfcff',
    '& fieldset': {
      borderColor: '#FFE0D4 !important',
      borderWidth: '2px !important',
    },
  },
  '&.Mui-focused': {
    backgroundColor: '#fffdfcff',
    '& fieldset': {
      borderColor: '#FFE0D4 !important',
      borderWidth: '2px !important',
    },
  },
  '& .MuiSelect-select': {
    padding: '10px 16px',
    display: 'flex',
    alignItems: 'center',
  },
  '& .MuiSelect-icon': {
    right: '14px',
  },
};

export default function AddAddressModal() {
  const {
    addressModalOpen,
    editingAddress,
    closeAddressModal,
    handleSaveAddress,
    isSavingAddress,
    addressErrorMessage,
  } = useCustomerDetailContext();

  const [addressType, setAddressType] = useState('Billing Address');
  const [addressText, setAddressText] = useState('');
  const [error, setError] = useState(false);

  // Sync state whenever editingAddress changes
  useEffect(() => {
    if (editingAddress) {
      setAddressType(editingAddress.title || editingAddress.type || 'Billing Address');
      setAddressText(editingAddress.address || editingAddress.fullAddress || '');
    } else {
      setAddressType('Billing Address');
      setAddressText('');
    }
    setError(false);
  }, [editingAddress, addressModalOpen]);

  if (!addressModalOpen) return null;

  const handleSubmit = (e) => {
    if (e) e.preventDefault();
    if (!addressText.trim()) {
      setError(true);
      return;
    }

    handleSaveAddress({
      title: addressType,
      address: addressText.trim(),
    });
  };

  return (
    <Dialog
      key={editingAddress?.id || 'new'}
      open={addressModalOpen}
      onClose={closeAddressModal}
      maxWidth={false}
      aria-labelledby="address-dialog-title"
      slotProps={{
        paper: {
          variant: 'addressDialog',
          component: 'form',
          noValidate: true,
          onSubmit: handleSubmit,
        },
      }}
    >
      {/* ── Dialog Header ── */}
      <AppDialogHeader
        id="address-dialog-title"
        title={editingAddress ? 'Edit Address' : 'Add New Address'}
        onClose={closeAddressModal}
      />

      {/* ── Dialog Body ── */}
      <DialogContent>
        {/* Backend API Error Banner */}
        {addressErrorMessage && (
          <Alert severity="error" sx={{ mb: '16px', borderRadius: '8px', fontSize: '0.84rem' }}>
            {addressErrorMessage}
          </Alert>
        )}

        {/* Select Address Type */}
        <Box sx={{ width: '100%', mb: '16px' }}>
          <Typography
            component="label"
            htmlFor="address-type-select"
            sx={{
              fontSize: '0.84375rem',
              fontWeight: 500,
              color: '#344054',
              mb: '6px',
              display: 'block',
            }}
          >
            Select Address Type
          </Typography>
          <Select
            id="address-type-select"
            fullWidth
            value={addressType}
            onChange={(e) => setAddressType(e.target.value)}
            displayEmpty
            IconComponent={DropdownChevronIcon}
            sx={pillSelectStyles}
          >
            {ADDRESS_TYPES.map((type) => (
              <MenuItem key={type} value={type} sx={{ fontSize: '0.84375rem' }}>
                {type}
              </MenuItem>
            ))}
          </Select>
        </Box>

        {/* New Address Text */}
        <FormField
          id="address-text-input"
          label="New Address"
          required
          multiline
          minRows={3}
          value={addressText}
          onChange={(e) => {
            setAddressText(e.target.value);
            if (error) setError(false);
          }}
          error={error}
          placeholder="enter customer address here..."
        />
      </DialogContent>

      {/* ── Dialog Footer ── */}
      <DialogActions disableSpacing>
        <Button
          type="button"
          onClick={closeAddressModal}
          disabled={isSavingAddress}
          sx={{
            height: '37px',
            padding: '9px 20px',
            borderRadius: '100px',
            backgroundColor: '#edf2f7',
            color: '#071437',
            fontWeight: 500,
            fontSize: '0.875rem',
            textTransform: 'none',
            lineHeight: 1,
            boxShadow: 'none',
            '&:hover': {
              backgroundColor: '#e2e8f0',
              boxShadow: 'none',
            },
          }}
        >
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={isSavingAddress}
          startIcon={isSavingAddress ? <CircularProgress size={16} color="inherit" /> : null}
          sx={{
            height: '37px',
            padding: '9px 20px',
            borderRadius: '100px',
            backgroundColor: '#DB5942',
            color: '#ffffff',
            fontWeight: 500,
            fontSize: '0.875rem',
            textTransform: 'none',
            lineHeight: 1,
            boxShadow: 'none',
            '&:hover': {
              backgroundColor: '#c94a34',
              boxShadow: 'none',
            },
          }}
        >
          {isSavingAddress ? 'Saving...' : 'Save Address'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
