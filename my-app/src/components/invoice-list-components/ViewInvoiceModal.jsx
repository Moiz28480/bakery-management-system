import {
  Dialog,
  DialogContent,
  DialogActions,
  Stack,
  Typography,
  Button,
  Divider,
} from '@mui/material';
import { useInvoiceListContext } from '../../context/InvoiceListContext';
import { AppDialogHeader, StatusChip } from '../common-components';

export default function ViewInvoiceModal() {
  const { viewInvoice, setViewInvoice } = useInvoiceListContext();

  const isOpen = Boolean(viewInvoice);
  if (!isOpen) return null;

  const handleClose = () => {
    setViewInvoice(null);
  };

  return (
    <Dialog
      open={isOpen}
      onClose={handleClose}
      maxWidth={false}
      aria-labelledby="view-invoice-dialog-title"
      slotProps={{ paper: { variant: 'categoryDialog' } }}
    >
      {/* Header */}
      <AppDialogHeader
        id="view-invoice-dialog-title"
        title="Invoice Details"
        onClose={handleClose}
      />

      {/* Body */}
      <DialogContent sx={{ mt: 1 }}>
        <Stack spacing="14px" useFlexGap>
          <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="body2" sx={{ color: '#596279', fontWeight: 500 }}>
              Invoice ID
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 600, color: '#071437' }}>
              {viewInvoice.invoiceId}
            </Typography>
          </Stack>

          <Divider sx={{ borderColor: '#f1f5f9' }} />

          <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="body2" sx={{ color: '#596279', fontWeight: 500 }}>
              Customer Name
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 600, color: '#e0533c' }}>
              {viewInvoice.customerName}
            </Typography>
          </Stack>

          <Divider sx={{ borderColor: '#f1f5f9' }} />

          <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="body2" sx={{ color: '#596279', fontWeight: 500 }}>
              Order ID
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 500, color: '#071437' }}>
              {viewInvoice.orderId}
            </Typography>
          </Stack>

          <Divider sx={{ borderColor: '#f1f5f9' }} />

          <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="body2" sx={{ color: '#596279', fontWeight: 500 }}>
              Invoice Date
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 500, color: '#071437' }}>
              {viewInvoice.invoiceDate}
            </Typography>
          </Stack>

          <Divider sx={{ borderColor: '#f1f5f9' }} />

          <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="body2" sx={{ color: '#596279', fontWeight: 500 }}>
              Total Amount
            </Typography>
            <Typography variant="body1" sx={{ fontWeight: 700, color: '#071437' }}>
              {viewInvoice.totalAmount}
            </Typography>
          </Stack>

          <Divider sx={{ borderColor: '#f1f5f9' }} />

          <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="body2" sx={{ color: '#596279', fontWeight: 500 }}>
              Payment Status
            </Typography>
            <StatusChip
              status={viewInvoice.status}
              size="small"
              sx={{ minWidth: '78px', fontWeight: 600, fontSize: '0.75rem' }}
            />
          </Stack>
        </Stack>
      </DialogContent>

      {/* Footer */}
      <DialogActions disableSpacing sx={{ mt: 2 }}>
        <Button type="button" variant="cancel" onClick={handleClose} sx={{ width: '100%' }}>
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
}

