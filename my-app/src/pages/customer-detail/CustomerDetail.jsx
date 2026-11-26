import { useEffect } from 'react';
import { Stack, Box, CircularProgress, Typography } from '@mui/material';
import { useDashboardContext } from '../../context/DashboardContext';
import { CustomerDetailProvider, useCustomerDetailContext } from '../../context/CustomerDetailContext';
import CustomerInfoCard from '../../components/customer-detail-components/CustomerInfoCard';
import CustomerAddressesCard from '../../components/customer-detail-components/CustomerAddressesCard';
import CustomerOrdersCard from '../../components/customer-detail-components/CustomerOrdersCard';
import CustomerInvoicesCard from '../../components/customer-detail-components/CustomerInvoicesCard';
import AddAddressModal from '../../components/customer-detail-components/AddAddressModal';
import { ConfirmDeleteDialog, PageBreadcrumbs } from '../../components/common-components';

function CustomerDetailContent() {
  const {
    customer,
    isLoading,
    isError,
    detailError,
    deleteCustomerModalOpen,
    closeDeleteCustomerModal,
    confirmDeleteCustomer,
    isDeletingCustomer,
    deleteAddressModalOpen,
    closeDeleteAddressModal,
    confirmDeleteAddress,
    isDeletingAddress,
  } = useCustomerDetailContext();

  const { setPageBreadcrumb } = useDashboardContext();

  useEffect(() => {
    if (customer?.name) {
      setPageBreadcrumb(
        <PageBreadcrumbs
          items={[
            { label: 'Customers List', to: '/customers' },
            { label: customer.name },
          ]}
        />
      );
    }
    return () => {
      setPageBreadcrumb(null);
    };
  }, [customer?.name, setPageBreadcrumb]);

  return (
    <>
      {isLoading ? (
        <Box sx={{ width: '100%', py: 8, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <CircularProgress size={40} sx={{ color: '#DB5942', mb: 2 }} />
          <Typography variant="body1" sx={{ color: '#596279' }}>
            Loading customer profile and history...
          </Typography>
        </Box>
      ) : isError ? (
        <Box sx={{ width: '100%', py: 8, textAlign: 'center', color: '#dc2626' }}>
          <Typography variant="h6" sx={{ mb: 1 }}>
            Failed to Load Customer
          </Typography>
          <Typography variant="body2" sx={{ color: '#596279' }}>
            {detailError || 'Unable to retrieve customer details from the server.'}
          </Typography>
        </Box>
      ) : (
        <Stack
          direction={{ xs: 'column', xl: 'row' }}
          spacing="20px"
          useFlexGap
          sx={{
            alignItems: 'flex-start',
            width: '100%',
            boxSizing: 'border-box',
            height: { xl: 'calc(100vh - 122px)' },
          }}
        >
          {/* ── Left Column: 409px ── */}
          <Stack
            spacing="20px"
            useFlexGap
            sx={{
              width: { xs: '100%', xl: '409px' },
              minWidth: { xl: '409px' },
              maxHeight: { xl: 'calc(100vh - 122px)' },
              overflowY: { xs: 'visible', xl: 'auto' },
              overflowX: 'hidden',
              boxSizing: 'border-box',
              pr: { xl: '6px' },
              scrollbarWidth: 'thin',
              scrollbarColor: 'transparent transparent',
              '&:hover': {
                scrollbarColor: '#cbd5e1 transparent',
              },
            }}
          >
            <CustomerInfoCard />
            <CustomerAddressesCard />
          </Stack>

          {/* ── Right Column: Fill ── */}
          <Stack
            spacing="40px"
            useFlexGap
            sx={{
              flex: 1,
              width: { xs: '100%', xl: 'calc(100% - 429px)' },
              minWidth: 0,
              maxHeight: { xl: 'calc(100vh - 122px)' },
              overflowY: { xs: 'visible', xl: 'auto' },
              overflowX: 'hidden',
              boxSizing: 'border-box',
              pr: { xl: '2px' },
              scrollbarWidth: 'thin',
              scrollbarColor: 'transparent transparent',
              '&:hover': {
                scrollbarColor: '#cbd5e1 transparent',
              },
            }}
          >
            <CustomerOrdersCard />
            <CustomerInvoicesCard />
          </Stack>
        </Stack>
      )}

      {/* ── Modal 1: Delete Customer Modal ── */}
      <ConfirmDeleteDialog
        open={deleteCustomerModalOpen}
        onClose={closeDeleteCustomerModal}
        onConfirm={confirmDeleteCustomer}
        loading={isDeletingCustomer}
        title="Delete Customer"
        description="Are you sure you want to delete this customer? This action cannot be undone, and all related orders and invoices will be affected"
        confirmText={isDeletingCustomer ? 'Deleting...' : 'Delete Customer'}
        cancelText="Cancel"
      />

      {/* ── Modal 2: Add / Edit Address Modal ── */}
      <AddAddressModal />

      {/* ── Modal 3: Remove Address Modal ── */}
      <ConfirmDeleteDialog
        open={deleteAddressModalOpen}
        onClose={closeDeleteAddressModal}
        onConfirm={confirmDeleteAddress}
        loading={isDeletingAddress}
        title="Remove Address?"
        description="This address will be permanently deleted from the customer's profile. Orders linked to this address will not be affected. Are you sure you want to proceed?"
        confirmText={isDeletingAddress ? 'Removing...' : 'Remove Address'}
        cancelText="Cancel"
      />
    </>
  );
}

export default function CustomerDetail() {
  return (
    <CustomerDetailProvider>
      <CustomerDetailContent />
    </CustomerDetailProvider>
  );
}
