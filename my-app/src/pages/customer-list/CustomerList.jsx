import { Box, Paper } from '@mui/material';
import { CustomerListProvider, useCustomerListContext } from '../../context/CustomerListContext';
import CustomerListActionBar from '../../components/customer-list-components/CustomerListActionBar';
import CustomerListTable from '../../components/customer-list-components/CustomerListTable';
import CustomerListPagination from '../../components/customer-list-components/CustomerListPagination';
import AddCustomerModal from '../../components/customer-list-components/AddCustomerModal';
import { ConfirmDeleteDialog } from '../../components/common-components';

function CustomerListContent() {
  const {
    deleteCustomerModalOpen,
    closeDeleteCustomerModal,
    confirmDeleteCustomer,
    isDeletingCustomer,
  } = useCustomerListContext();

  return (
    <Box sx={{ width: '100%', boxSizing: 'border-box' }}>
      <Paper variant="ordersMainCard" elevation={0}>
        {/* ── Control Bar: Search & Add Customer Button ── */}
        <CustomerListActionBar />

        {/* ── Responsive Customers Table ── */}
        <CustomerListTable />

        {/* ── Pagination Controls ── */}
        <CustomerListPagination />
      </Paper>

      {/* ── Add New Customer Modal ── */}
      <AddCustomerModal />

      {/* ── Delete Customer Modal ── */}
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
    </Box>
  );
}

export default function CustomerList() {
  return (
    <CustomerListProvider>
      <CustomerListContent />
    </CustomerListProvider>
  );
}
