import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogActions,
  Stack,
  Button,
  Alert,
  CircularProgress,
} from '@mui/material';
import { useCustomerListContext } from '../../context/CustomerListContext';
import { AppDialogHeader, FormField } from '../common-components';

export default function AddCustomerModal() {
  const {
    isAddModalOpen,
    closeAddCustomerModal,
    handleSaveCustomer,
    isSavingCustomer,
    modalErrorMessage,
    setModalErrorMessage,
  } = useCustomerListContext();

  // Form input states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [vatNumber, setVatNumber] = useState('');
  const [peppolAddress, setPeppolAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState({});

  // Reset form inputs whenever modal opens or closes
  useEffect(() => {
    if (isAddModalOpen) {
      setName('');
      setEmail('');
      setPhone('');
      setVatNumber('');
      setPeppolAddress('');
      setNotes('');
      setErrors({});
    }
  }, [isAddModalOpen]);

  if (!isAddModalOpen) return null;

  const handleSubmit = (e) => {
    if (e) e.preventDefault();

    // Validate required fields
    const newErrors = {};
    if (!name.trim()) newErrors.name = true;
    if (!email.trim()) newErrors.email = true;
    if (!phone.trim()) newErrors.phone = true;

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    handleSaveCustomer({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      vatNumber: vatNumber.trim(),
      peppolAddress: peppolAddress.trim(),
      notes: notes.trim(),
    });
  };

  return (
    <Dialog
      open={isAddModalOpen}
      onClose={closeAddCustomerModal}
      maxWidth={false}
      aria-labelledby="add-customer-dialog-title"
      slotProps={{
        paper: {
          variant: 'customerFormDialog',
          component: 'form',
          noValidate: true,
          onSubmit: handleSubmit,
        },
      }}
    >
      {/* ── Dialog Header ── */}
      <AppDialogHeader
        id="add-customer-dialog-title"
        title="Add new Customer"
        onClose={closeAddCustomerModal}
      />

      {/* ── Dialog Body ── */}
      <DialogContent>
        {/* Backend API Error Banner */}
        {modalErrorMessage && (
          <Alert severity="error" sx={{ mb: '16px', borderRadius: '8px', fontSize: '0.84rem' }}>
            {modalErrorMessage}
          </Alert>
        )}

        {/* Row 1: Name* & Email Address* */}
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing="15px"
          useFlexGap
          sx={{ width: '100%' }}
        >
          <FormField
            id="customer-name-input"
            label="Name"
            required
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((prev) => ({ ...prev, name: false }));
            }}
            error={errors.name}
            placeholder="enter customer name here..."
            formControlSx={{ flex: 1 }}
          />

          <FormField
            id="customer-email-input"
            type="email"
            label="Email Address"
            required
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((prev) => ({ ...prev, email: false }));
              if (modalErrorMessage) setModalErrorMessage('');
            }}
            error={errors.email || (modalErrorMessage && modalErrorMessage.toLowerCase().includes('email'))}
            placeholder="enter email address here..."
            formControlSx={{ flex: 1 }}
          />
        </Stack>

        {/* Row 2: Phone Number* & VAT Number */}
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing="15px"
          useFlexGap
          sx={{ width: '100%' }}
        >
          <FormField
            id="customer-phone-input"
            label="Phone Number"
            required
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (errors.phone) setErrors((prev) => ({ ...prev, phone: false }));
            }}
            error={errors.phone}
            placeholder="enter phone number here..."
            formControlSx={{ flex: 1 }}
          />

          <FormField
            id="customer-vat-input"
            label="VAT Number"
            value={vatNumber}
            onChange={(e) => setVatNumber(e.target.value)}
            placeholder="enter VAT number here..."
            formControlSx={{ flex: 1 }}
          />
        </Stack>

        {/* Row 3: Poppol Address */}
        <FormField
          id="customer-peppol-input"
          label="Poppol Address"
          value={peppolAddress}
          onChange={(e) => setPeppolAddress(e.target.value)}
          placeholder="enter poppol address here..."
        />

        {/* Row 4: Additional Notes */}
        <FormField
          id="customer-notes-input"
          label="Additional Notes"
          multiline
          minRows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="enter special requests, preferences, etc."
        />
      </DialogContent>

      {/* ── Dialog Footer ── */}
      <DialogActions disableSpacing>
        <Button
          type="button"
          onClick={closeAddCustomerModal}
          disabled={isSavingCustomer}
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
          disabled={isSavingCustomer}
          startIcon={isSavingCustomer ? <CircularProgress size={16} color="inherit" /> : null}
          sx={{
            height: '37px',
            minWidth: '146px',
            padding: '9px 15px',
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
          {isSavingCustomer ? 'Saving...' : 'Save Customer'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
