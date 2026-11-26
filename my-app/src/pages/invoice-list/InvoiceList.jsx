import { Box, Paper } from '@mui/material';
import { InvoiceListProvider } from '../../context/InvoiceListContext';
import InvoiceListActionBar from '../../components/invoice-list-components/InvoiceListActionBar';
import InvoiceListTable from '../../components/invoice-list-components/InvoiceListTable';
import InvoiceListPagination from '../../components/invoice-list-components/InvoiceListPagination';
import ViewInvoiceModal from '../../components/invoice-list-components/ViewInvoiceModal';

export default function InvoiceList() {
  return (
    <InvoiceListProvider>
      <Box sx={{ width: '100%', boxSizing: 'border-box' }}>
        <Paper variant="ordersMainCard" elevation={0}>
          {/* ── Control Bar: Tabs, Search & Date/Status Filters ── */}
          <InvoiceListActionBar />

          {/* ── Responsive Invoices Table ── */}
          <InvoiceListTable />

          {/* ── Pagination Controls ── */}
          <InvoiceListPagination />
        </Paper>

        {/* ── View Invoice Details Modal ── */}
        <ViewInvoiceModal />
      </Box>
    </InvoiceListProvider>
  );
}
