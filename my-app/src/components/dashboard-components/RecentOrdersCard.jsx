import {
  Box,
  Typography,
  TableContainer,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  IconButton,
  Paper,
  Stack,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useDashboardContext } from '../../context/DashboardContext';
import ActionEyeIcon from '../../assets/image/svgs/action-view-eye.svg?react';
import { StatusChip } from '../common-components';

export default function RecentOrdersCard({
  title = 'Recent Orders',
  subtitle = 'Latest bakery orders',
  orders,
  onViewOrder,
}) {
  const context = useDashboardContext();
  const navigate = useNavigate();
  const orderList = orders ?? context?.recentOrders ?? [];

  const handleView = (order) => {
    if (onViewOrder) {
      onViewOrder(order);
    } else {
      const targetId = order.id || order.orderId;
      if (targetId) {
        navigate(`/orders/${targetId}`);
      }
    }
  };

  return (
    <Paper
      variant="dashboardCard"
      elevation={0}
      sx={{
        padding: '24px',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* ── Title & Subtitle ── */}
      <Stack spacing="2px" sx={{ mb: '16px' }}>
        <Typography
          sx={{
            fontSize: '1rem',
            fontWeight: 700,
            color: 'text.primary',
            lineHeight: 1.3,
          }}
        >
          {title}
        </Typography>
        <Typography
          sx={{
            fontSize: '0.8125rem',
            color: 'text.secondary',
            fontWeight: 400,
            lineHeight: 1.3,
          }}
        >
          {subtitle}
        </Typography>
      </Stack>

      {/* ── Table Container ── */}
      <TableContainer
        sx={{
          width: '100%',
          overflowX: 'auto',
          WebkitOverflowScrolling: 'touch',
          flexGrow: 1,
          scrollbarWidth: 'thin',
          scrollbarColor: '#cbd5e1 transparent',
          '&::-webkit-scrollbar': {
            height: '6px',
          },
          '&::-webkit-scrollbar-track': {
            background: 'transparent',
          },
          '&::-webkit-scrollbar-thumb': {
            backgroundColor: '#cbd5e1',
            borderRadius: '9999px',
          },
        }}
      >
        <Table
          sx={{
            width: '100%',
            minWidth: '842px',
            borderCollapse: 'separate',
            borderSpacing: 0,
            mt: '8px',
          }}
        >
          <Box component="colgroup">
            {['80px', '116px', '130px', '188px', '165px', '110px', '53px'].map((width, idx) => (
              <Box key={idx} component="col" sx={{ width }} />
            ))}
          </Box>

          <TableHead>
            <TableRow>
              <TableCell>Order ID</TableCell>
              <TableCell>Date</TableCell>
              <TableCell>Customer</TableCell>
              <TableCell>Items</TableCell>
              <TableCell>Deadline</TableCell>
              <TableCell>Status</TableCell>
              <TableCell align="center">Actions</TableCell>
            </TableRow>
          </TableHead>

          <TableBody
            sx={{
              '& tr:last-child td': {
                borderBottom: 'none',
              },
            }}
          >
            {orderList.length === 0 ? (
              <TableRow sx={{ height: '52px' }}>
                <TableCell colSpan={7} align="center" sx={{ py: 3, color: 'text.secondary' }}>
                  No recent orders found
                </TableCell>
              </TableRow>
            ) : (
              orderList.map((order, index) => (
                <TableRow key={order.id || index} sx={{ height: '52px' }}>
                  <TableCell>{order.id}</TableCell>
                  <TableCell>{order.date}</TableCell>
                  <TableCell sx={{ color: 'text.priceOrange !important', fontWeight: 600 }}>
                    {order.customer}
                  </TableCell>
                  <TableCell sx={{ color: 'text.primary' }}>{order.items}</TableCell>
                  <TableCell sx={{ color: 'text.primary' }}>{order.deadline}</TableCell>
                  <TableCell>
                    <StatusChip status={order.status} />
                  </TableCell>
                  <TableCell align="center">
                    <IconButton
                      size="small"
                      className="action-icon"
                      disableRipple
                      onClick={() => handleView(order)}
                      title="View Details"
                      color="eye"
                    >
                      <ActionEyeIcon width={15} height={12} style={{ color: 'currentColor', flexShrink: 0 }} />
                    </IconButton>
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
