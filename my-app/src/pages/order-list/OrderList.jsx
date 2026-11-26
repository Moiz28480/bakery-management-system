import { Box, Paper } from '@mui/material';
import { OrderListProvider } from '../../context/OrderListContext';
import OrderListActionBar from '../../components/order-list-components/OrderListActionBar';
import OrderListTable from '../../components/order-list-components/OrderListTable';
import OrderListPagination from '../../components/order-list-components/OrderListPagination';

export default function OrderList() {
  return (
    <OrderListProvider>
      <Box sx={{ width: '100%', boxSizing: 'border-box' }}>
        <Paper variant="ordersMainCard" elevation={0}>
          {/* ── Control Bar: Search, Filters & Create Button ── */}
          <OrderListActionBar />

          {/* ── Responsive Orders Table ── */}
          <OrderListTable />

          {/* ── Pagination Controls ── */}
          <OrderListPagination />
        </Paper>
      </Box>
    </OrderListProvider>
  );
}
