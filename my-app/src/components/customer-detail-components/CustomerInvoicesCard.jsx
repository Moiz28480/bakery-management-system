import {
  Paper,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Box,
} from '@mui/material';
import { useCustomerDetailContext } from '../../context/CustomerDetailContext';
import { StatusChip, TableActionButtons } from '../common-components';

// Proportional column widths matching the second reference image (total 100%)
const INVOICE_COL_WIDTHS = [
  '5%',   // 1. #
  '20%',  // 2. Invoice ID
  '22%',  // 3. Order IDs
  '18%',  // 4. Invoice Date
  '15%',  // 5. Total Amount
  '13%',  // 6. Status
  '7%',   // 7. Actions
];

export default function CustomerInvoicesCard() {
  const { invoices } = useCustomerDetailContext();

  return (
    <Paper variant="ordersMainCard" sx={{ width: '100%', p: '20px 24px', boxSizing: 'border-box' }}>
      <Typography component="h2" sx={{ fontSize: '1.125rem', fontWeight: 600, color: '#071437', mb: '12px' }}>
        Invoices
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
            minWidth: { xs: '650px', lg: '100% !important' },
            tableLayout: 'fixed',
          }}
        >
          <Box component="colgroup">
            {INVOICE_COL_WIDTHS.map((width, idx) => (
              <Box component="col" key={idx} sx={{ width }} />
            ))}
          </Box>

          <TableHead>
            <TableRow>
              <TableCell sx={{ pl: '8px' }}>#</TableCell>
              <TableCell>Invoice ID</TableCell>
              <TableCell>Order IDs</TableCell>
              <TableCell>Invoice Date</TableCell>
              <TableCell>Total Amount</TableCell>
              <TableCell align="center">Status</TableCell>
              <TableCell align="right" sx={{ pr: '8px' }}>
                Actions
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {invoices.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={7}
                  align="center"
                  sx={{ py: 4, color: '#596279', fontSize: '0.875rem' }}
                >
                  No invoices recorded for this customer.
                </TableCell>
              </TableRow>
            ) : (
              invoices.map((inv, idx) => (
                <TableRow key={inv.id || idx}>
                  {/* 1. # */}
                  <TableCell sx={{ pl: '8px', color: '#596279 !important', fontSize: '0.8125rem', fontWeight: 400 }}>
                    {idx + 1}
                  </TableCell>

                  {/* 2. Invoice ID (Bold Dark Navy) */}
                  <TableCell sx={{ color: '#071437 !important', fontWeight: 400 }}>
                    {inv.invoiceId}
                  </TableCell>  

                  {/* 3. Order IDs (Bold Dark Navy) */}
                  <TableCell sx={{ color: '#071437', fontWeight: 400 }}>
                    {inv.orderIds}
                  </TableCell>  

                  {/* 4. Invoice Date (Regular Muted Gray) */}
                  <TableCell sx={{ color: '#596279 !important', fontWeight: 400 }}>
                    {inv.invoiceDate}
                  </TableCell>

                  {/* 5. Total Amount (Bold Dark Navy) */}
                  <TableCell className="total-price-bold" sx={{ color: '#071437', fontWeight: 500 }}>
                    {inv.totalAmount}
                  </TableCell>

                  {/* 6. Status */}
                  <TableCell align="center" className="status-cell">
                    <StatusChip status={inv.status} />
                  </TableCell>

                  {/* 7. Actions */}
                  <TableCell align="right" sx={{ pr: '8px' }} className="actions-cell">
                    <TableActionButtons
                      viewTo={inv.invoiceId ? `/invoices/${inv.invoiceId}` : '/invoices'}
                      viewTitle="View Invoice"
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
