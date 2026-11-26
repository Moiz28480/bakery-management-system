import { Stack, Box, Typography, CircularProgress } from '@mui/material';
import { OrderDetailProvider, useOrderDetailContext } from '../../context/OrderDetailContext';
import CustomerDetailCard from '../../components/order-detail-components/CustomerDetailCard';
import OrderInfoCard from '../../components/order-detail-components/OrderInfoCard';
import OrderItemsDetailCard from '../../components/order-detail-components/OrderItemsDetailCard';
import { ConfirmDeleteDialog } from '../../components/common-components';

function OrderDetailContent() {
  const {
    isLoading,
    isError,
    detailError,
    deleteModalOpen,
    deleteTarget,
    closeDeleteModal,
    confirmDelete,
  } = useOrderDetailContext();

  return (
    <>
      {isLoading ? (
        <Box sx={{ width: '100%', py: 8, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <CircularProgress size={40} sx={{ color: '#DB5942', mb: 2 }} />
          <Typography variant="body1" sx={{ color: '#596279' }}>
            Loading order details...
          </Typography>
        </Box>
      ) : isError ? (
        <Box sx={{ width: '100%', py: 8, textAlign: 'center', color: '#dc2626' }}>
          <Typography variant="h6" sx={{ mb: 1 }}>
            Failed to Load Order
          </Typography>
          <Typography variant="body2" sx={{ color: '#596279' }}>
            {detailError || 'Unable to load order details. Please try again.'}
          </Typography>
        </Box>
      ) : (
        <Stack
          direction={{ xs: 'column', xl: 'row' }}
          spacing="24px"
          useFlexGap
          sx={{ alignItems: 'flex-start', width: '100%', boxSizing: 'border-box' }}
        >
          {/* ── Left Stack: 408px desktop, 100% on tablet/mobile ── */}
          <Stack
            spacing="15px"
            useFlexGap
            sx={{
              width: { xs: '100%', xl: '408px' },
              minWidth: { xs: 0, xl: '408px' },
              flexShrink: 0,
            }}
          >
            {/* Card 1: Customer Information */}
            <CustomerDetailCard />

            {/* Card 2: Order Information */}
            <OrderInfoCard />
          </Stack>

          {/* ── Right Card: Order Items Detail ── */}
          <OrderItemsDetailCard />
        </Stack>
      )}

      {/* ── Delete Modal ── */}
      <ConfirmDeleteDialog
        open={deleteModalOpen}
        onClose={closeDeleteModal}
        onConfirm={confirmDelete}
        title={deleteTarget?.type === 'item' ? 'Delete Order Item' : 'Delete Order'}
        description={
          deleteTarget?.type === 'item'
            ? `Are you sure you want to delete "${deleteTarget?.item?.name}" from this order? This action cannot be undone.`
            : 'Are you sure you want to delete this order? This action cannot be undone, and all associated details will be permanently removed.'
        }
        confirmText={deleteTarget?.type === 'item' ? 'Delete Item' : 'Delete Order'}
        cancelText="Cancel"
      />
    </>
  );
}

export default function OrderDetail() {
  return (
    <OrderDetailProvider>
      <OrderDetailContent />
    </OrderDetailProvider>
  );
}
