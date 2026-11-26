import { Stack } from '@mui/material';
import { CreateOrderProvider, useCreateOrderContext } from '../../context/CreateOrderContext';
import CustomerInfoCard from '../../components/create-order-components/CustomerInfoCard';
import OrderItemsCard from '../../components/create-order-components/OrderItemsCard';
import { ConfirmDeleteDialog } from '../../components/common-components';

function CreateOrderContent() {
  const { deleteModalOpen, cancelDeleteItem, handleDeleteItem } = useCreateOrderContext();

  return (
    <>
      <Stack
        direction={{ xs: 'column', xl: 'row' }}
        spacing="24px"
        useFlexGap
        sx={{ alignItems: 'flex-start', width: '100%', boxSizing: 'border-box' }}
      >
        {/* ── Left Card: Customer Information ── */}
        <CustomerInfoCard />

        {/* ── Right Card: Order Items & Actions ── */}
        <OrderItemsCard />
      </Stack>

      {/* ── Delete Modal ── */}
      <ConfirmDeleteDialog
        open={deleteModalOpen}
        onClose={cancelDeleteItem}
        onConfirm={handleDeleteItem}
        title="Delete Order"
        description="Are you sure you want to delete this order? This action cannot be undone, and all associated details will be permanently removed."
        confirmText="Delete Order"
        cancelText="Cancel"
      />
    </>
  );
}

export default function CreateOrder() {
  return (
    <CreateOrderProvider>
      <CreateOrderContent />
    </CreateOrderProvider>
  );
}
