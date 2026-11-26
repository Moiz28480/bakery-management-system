import { useState } from 'react';
import {
  Box,
  Stack,
  TableContainer,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Typography,
  CircularProgress,
} from '@mui/material';
import { useOrderListContext } from '../../context/OrderListContext';
import { StatusChip, TableActionButtons, ConfirmDeleteDialog, showToast } from '../common-components';

const ORDER_COL_WIDTHS = ['35px', '80px', '140px', '260px', '100px', '120px', '125px', '175px', '125px', '120px'];

export default function OrderListTable() {
  const {
    filteredOrders,
    deleteOrder,
    isLoading,
    isError,
    queryError,
    currentPage = 1,
    pageSize = 10,
    isDeleting,
  } = useOrderListContext();
  const [orderToDelete, setOrderToDelete] = useState(null);

  const handleConfirmDelete = async () => {
    if (orderToDelete) {
      try {
        await deleteOrder(orderToDelete.orderId || orderToDelete.id);
        showToast('success', 'Order deleted successfully');
        setOrderToDelete(null);
      } catch {
        showToast('error', 'Failed to delete order');
      }
    }
  };

  return (
    <Box sx={{ width: '100%', mt: '8px' }}>
      <TableContainer className="orders-table-container">
        <Table className="orders-table">
          <Box component="colgroup">
            {ORDER_COL_WIDTHS.map((width, idx) => (
              <Box component="col" key={idx} sx={{ width }} />
            ))}
          </Box>

          <TableHead>
            <TableRow>
              <TableCell style={{ width: '35px', paddingLeft: '8px' }}>#</TableCell>
              <TableCell style={{ width: '80px' }}>Order ID</TableCell>
              <TableCell style={{ width: '140px' }}>Customer</TableCell>
              <TableCell style={{ width: '260px' }}>Items</TableCell>
              <TableCell style={{ width: '100px' }}>Total Price</TableCell>
              <TableCell style={{ width: '120px' }}>Order Type</TableCell>
              <TableCell style={{ width: '125px' }}>Date Added</TableCell>
              <TableCell style={{ width: '175px' }}>Deadline</TableCell>
              <TableCell align="center" style={{ width: '125px' }}>Status</TableCell>
              <TableCell align="right" style={{ width: '120px', paddingRight: '12px' }}>Actions</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {/* ── 1. Loading State ── */}
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={10} align="center" sx={{ py: 6, color: '#596279' }}>
                  <CircularProgress size={32} sx={{ color: '#DB5942', mb: 1 }} />
                  <Typography variant="body2">Loading orders from database...</Typography>
                </TableCell>
              </TableRow>
            ) : isError ? (
              /* ── 2. Error State ── */
              <TableRow>
                <TableCell colSpan={10} align="center" sx={{ py: 6, color: '#dc2626' }}>
                  <Typography variant="body2" sx={{ fontWeight: 500 }}>
                    {queryError || 'Unable to load orders. Please check your connection.'}
                  </Typography>
                </TableCell>
              </TableRow>
            ) : filteredOrders.length === 0 ? (
              /* ── 3. Empty State ── */
              <TableRow>
                <TableCell colSpan={10} align="center" sx={{ py: 6, color: '#8e9baf' }}>
                  <Typography variant="body2">No orders found matching your search.</Typography>
                </TableCell>
              </TableRow>
            ) : (
              /* ── 4. Live Order Rows ── */
              filteredOrders.map((order, idx) => (
                <TableRow key={order.orderId || order.id || idx}>
                  {/* 1. # */}
                  <TableCell style={{ width: '35px', paddingLeft: '8px', color: '#8e9baf', fontSize: '0.75rem' }}>
                    {(currentPage - 1) * pageSize + idx + 1}
                  </TableCell>

                  {/* 2. Order ID */}
                  <TableCell className="order-id-text" style={{ width: '80px' }}>
                    {order.orderId}
                  </TableCell>

                  {/* 3. Customer */}
                  <TableCell
                    style={{ width: '140px' }}
                    sx={{ color: '#e0533c !important', fontWeight: 400 }}
                  >
                    {order.customer}
                  </TableCell>

                  {/* 4. Items */}
                  <TableCell style={{ width: '260px', color: '#596279' }}>
                    {order.items}
                  </TableCell>

                  {/* 5. Total Price */}
                  <TableCell className="total-price-bold" style={{ width: '100px' }}>
                    {order.totalPrice}
                  </TableCell>

                  {/* 6. Order Type */}
                  <TableCell style={{ width: '120px' }}>
                    <Stack
                      component="span"
                      direction="row"
                      spacing="8px"
                      useFlexGap
                      sx={{ color: '#596279', display: 'inline-flex', alignItems: 'center' }}
                    >
                      <Typography component="span" fontSize="inherit" color="inherit">
                        {order.orderTypeIcon}
                      </Typography>
                      <Typography component="span" fontSize="inherit" color="inherit">
                        {order.orderType}
                      </Typography>
                    </Stack>
                  </TableCell>

                  {/* 7. Date Added */}
                  <TableCell style={{ width: '125px' }}>
                    {order.dateAdded}
                  </TableCell>

                  {/* 8. Deadline */}
                  <TableCell style={{ width: '175px' }}>
                    {order.deadline}
                  </TableCell>

                  {/* 9. Status */}
                  <TableCell className="status-cell">
                    <StatusChip status={order.status} />
                  </TableCell>

                  {/* 10. Actions */}
                  <TableCell className="actions-cell">
                    <TableActionButtons
                      viewTo={`/orders/${order.orderId}`}
                      viewTitle="View Details"
                      editTo={`/create-order?editId=${order.orderId}`}
                      editTitle="Edit Order"
                      onDelete={() => setOrderToDelete(order)}
                      deleteTitle="Delete Order"
                    />
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Delete Order Confirmation Modal matching Bootstrap project #deleteOrderModal */}
      <ConfirmDeleteDialog
        open={Boolean(orderToDelete)}
        onClose={() => setOrderToDelete(null)}
        onConfirm={handleConfirmDelete}
        loading={isDeleting}
        title="Delete Order"
        description="Are you sure you want to delete this order? This action cannot be undone, and all associated details will be permanently removed."
        confirmText={isDeleting ? 'Deleting...' : 'Delete Order'}
        cancelText="Cancel"
      />
    </Box>
  );
}
