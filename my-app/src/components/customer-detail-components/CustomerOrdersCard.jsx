import {
  Paper,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Stack,
  Box,
} from '@mui/material';
import { useCustomerDetailContext } from '../../context/CustomerDetailContext';
import { StatusChip, TableActionButtons } from '../common-components';

// Proportional column widths matching the second reference image (total 100%)
const ORDER_COL_WIDTHS = [
  '4%',   // 1. #
  '9%',   // 2. Order ID
  '15%',  // 3. Order Date
  '10%',  // 4. Total Items
  '19%',  // 5. Deadline
  '13%',  // 6. Order Type
  '12%',  // 7. Status
  '11%',  // 8. Total Price
  '7%',   // 9. Actions
];

export default function CustomerOrdersCard() {
  const { orders } = useCustomerDetailContext();

  return (
    <Paper variant="ordersMainCard" sx={{ width: '100%', p: '20px 24px', boxSizing: 'border-box' }}>
      <Typography component="h2" sx={{ fontSize: '1.125rem', fontWeight: 600, color: '#071437', mb: '12px' }}>
        Orders
      </Typography>

      <TableContainer
        className="orders-table-container"
        sx={{
          maxHeight: 'none',
          overflowX: { xs: 'auto', lg: 'hidden' },
          width: '100%',
          p: 0,
        }}
      >
        <Table
          className="orders-table"
          sx={{
            width: '100%',
            minWidth: { xs: '760px', lg: '100% !important' },
            tableLayout: 'fixed',
          }}
        >
          <Box component="colgroup">
            {ORDER_COL_WIDTHS.map((width, idx) => (
              <Box component="col" key={idx} sx={{ width }} />
            ))}
          </Box>

          <TableHead>
            <TableRow>
              <TableCell sx={{ pl: '8px' }}>#</TableCell>
              <TableCell>Order ID</TableCell>
              <TableCell>Order Date</TableCell>
              <TableCell>Total Items</TableCell>
              <TableCell>Deadline</TableCell>
              <TableCell>Order Type</TableCell>
              <TableCell align="center">Status</TableCell>
              <TableCell>Total Price</TableCell>
              <TableCell align="right" sx={{ pr: '8px' }}>
                Actions
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {orders.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={9}
                  align="center"
                  sx={{ py: 4, color: '#596279', fontSize: '0.875rem' }}
                >
                  No orders recorded for this customer.
                </TableCell>
              </TableRow>
            ) : (
              orders.map((order, idx) => (
                <TableRow key={order.id || idx}>
                  {/* 1. # */}
                  <TableCell sx={{ pl: '8px', color: '#596279 !important', fontSize: '0.8125rem', fontWeight: 400 }}>
                    {idx + 1}
                  </TableCell>

                  {/* 2. Order ID (Regular Muted Gray) */}
                  <TableCell sx={{ color: '#596279 !important', fontWeight: 400 }}>
                    {order.orderId}
                  </TableCell>

                  {/* 3. Order Date (Bold Dark Navy) */}
                  <TableCell sx={{ color: '#071437', fontWeight: 400 }}>
                    {order.orderDate}
                  </TableCell>

                  {/* 4. Total Items (Regular Muted Gray) */}
                  <TableCell sx={{ color: '#596279 !important', fontWeight: 400 }}>
                    {order.totalItems}
                  </TableCell>

                  {/* 5. Deadline (Bold Dark Navy) */}
                  <TableCell sx={{ color: '#071437', fontWeight: 400 }}>
                    {order.deadline}
                  </TableCell>

                  {/* 6. Order Type (Regular Muted Gray with Icon) */}
                  <TableCell sx={{ color: '#596279 !important', fontWeight: 400 }}>
                    <Stack
                      component="span"
                      direction="row"
                      spacing="6px"
                      useFlexGap
                      sx={{ display: 'inline-flex', alignItems: 'center', color: '#596279' }}
                    >
                      <Typography component="span" fontSize="inherit" color="inherit">
                        {order.orderTypeIcon}
                      </Typography>
                      <Typography component="span" fontSize="inherit" color="inherit">
                        {order.orderType}
                      </Typography>
                    </Stack>
                  </TableCell>

                  {/* 7. Status */}
                  <TableCell align="center" className="status-cell">
                    <StatusChip status={order.status} />
                  </TableCell>

                  {/* 8. Total Price (Bold Dark Navy) */}
                  <TableCell className="total-price-bold" sx={{ color: '#071437', fontWeight: 500 }}>
                    {order.totalPrice}
                  </TableCell>

                  {/* 9. Actions */}
                  <TableCell align="right" sx={{ pr: '8px' }} className="actions-cell">
                    <TableActionButtons
                      viewTo={order.orderId ? `/orders/${order.orderId}` : '/orders'}
                      viewTitle="View Order"
                    />
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
}
