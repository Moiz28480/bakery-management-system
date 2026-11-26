import {
  Stack,
  Typography,
  TableContainer,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Paper,
} from '@mui/material';
import { useDashboardContext } from '../../context/DashboardContext';

export default function StockAlertsCard({
  title = 'Stock Alerts',
  subtitle = 'Low Stock Items',
  items,
}) {
  const context = useDashboardContext();
  const alertList = items ?? context?.stockAlerts ?? [];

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
            borderCollapse: 'separate',
            borderSpacing: 0,
            mt: '8px',
          }}
        >
          <TableHead>
            <TableRow>
              <TableCell>Item Name</TableCell>
              <TableCell>Type</TableCell>
              <TableCell>In Stock</TableCell>
              <TableCell>Required</TableCell>
            </TableRow>
          </TableHead>

          <TableBody
            sx={{
              '& tr:last-child td': {
                borderBottom: 'none',
              },
            }}
          >
            {alertList.length === 0 ? (
              <TableRow sx={{ height: '52px' }}>
                <TableCell colSpan={4} align="center" sx={{ py: 3, color: 'text.secondary' }}>
                  No stock alerts
                </TableCell>
              </TableRow>
            ) : (
              alertList.map((item, index) => (
                <TableRow key={index} sx={{ height: '52px' }}>
                  <TableCell sx={{ color: 'text.primary' }}>{item.name || item.itemName}</TableCell>
                  <TableCell>{item.type}</TableCell>
                  <TableCell>{item.inStock}</TableCell>
                  <TableCell>{item.required}</TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
}
