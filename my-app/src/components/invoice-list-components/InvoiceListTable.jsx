import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  CircularProgress,
} from '@mui/material';
import { useInvoiceListContext } from '../../context/InvoiceListContext';
import { StatusChip, TableActionButtons } from '../common-components';

const INVOICE_COL_WIDTHS = ['45px', '120px', '180px', '130px', '160px', '140px', '130px', '90px'];

export default function InvoiceListTable() {
  const {
    filteredInvoices,
    isLoading,
    isError,
    queryError,
    currentPage = 1,
    pageSize = 10,
  } = useInvoiceListContext();

  return (
    <Box sx={{ width: '100%', mt: '8px' }}>
      <TableContainer className="orders-table-container">
        <Table className="orders-table">
          <Box component="colgroup">
            {INVOICE_COL_WIDTHS.map((width, idx) => (
              <Box component="col" key={idx} sx={{ width }} />
            ))}
          </Box>

          <TableHead>
            <TableRow>
              <TableCell style={{ width: '45px', paddingLeft: '10px' }}>#</TableCell>
              <TableCell style={{ width: '120px' }}>Invoice ID</TableCell>
              <TableCell style={{ width: '180px' }}>Customer Name</TableCell>
              <TableCell style={{ width: '130px' }}>Order ID</TableCell>
              <TableCell style={{ width: '160px' }}>Invoice Date</TableCell>
              <TableCell style={{ width: '140px' }}>Total Amount</TableCell>
              <TableCell align="center" style={{ width: '130px' }}>Status</TableCell>
              <TableCell align="right" style={{ width: '90px', paddingRight: '10px' }}>
                Actions
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {/* ── 1. Loading State ── */}
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={8} align="center" sx={{ py: 6, color: '#596279' }}>
                  <CircularProgress size={32} sx={{ color: '#DB5942', mb: 1 }} />
                  <Typography variant="body2">Loading invoices from database...</Typography>
                </TableCell>
              </TableRow>
            ) : isError ? (
              /* ── 2. Error State ── */
              <TableRow>
                <TableCell colSpan={8} align="center" sx={{ py: 6, color: '#dc2626' }}>
                  <Typography variant="body2" sx={{ fontWeight: 500 }}>
                    {queryError || 'Unable to load invoices. Please check your connection.'}
                  </Typography>
                </TableCell>
              </TableRow>
            ) : filteredInvoices.length === 0 ? (
              /* ── 3. Empty State ── */
              <TableRow>
                <TableCell colSpan={8} align="center" sx={{ py: 6, color: '#8e9baf' }}>
                  <Typography variant="body2">No invoices found matching your filters.</Typography>
                </TableCell>
              </TableRow>
            ) : (
              /* ── 4. Live Invoice Rows ── */
              filteredInvoices.map((invoice, idx) => (
                <TableRow key={invoice.id || invoice.invoiceId || idx}>
                  {/* 1. # */}
                  <TableCell style={{ width: '45px', paddingLeft: '10px' }}>
                    {(currentPage - 1) * pageSize + idx + 1}
                  </TableCell>

                  {/* 2. Invoice ID */}
                  <TableCell style={{ width: '120px' }} className="order-id-text">
                    {invoice.invoiceNumber || invoice.invoiceId}
                  </TableCell>

                  {/* 3. Customer Name (Orange highlight) */}
                  <TableCell
                    style={{ width: '180px' }}
                    sx={{ color: '#e0533c !important', fontWeight: 400 }}
                  >
                    {invoice.customerName}
                  </TableCell>

                  {/* 4. Order ID */}
                  <TableCell style={{ width: '130px'  }}>
                    {invoice.orderId}
                  </TableCell>

                  {/* 5. Invoice Date */}
                  <TableCell style={{ width: '160px', color:'#596279' }}>
                    {invoice.invoiceDate}
                  </TableCell>

                  {/* 6. Total Amount (Bold) */}
                  <TableCell style={{ width: '140px' }} className="total-price-bold">
                    {invoice.totalAmount}
                  </TableCell>

                  {/* 7. Status Chip */}
                  <TableCell align="center" style={{ width: '130px' }} className="status-cell">
                    <StatusChip
                      status={invoice.status}
                      sx={{ minWidth: '78px', fontWeight: 600, fontSize: '0.75rem' }}
                    />
                  </TableCell>

                  {/* 8. Actions (View Icon) */}
                  <TableCell align="right" style={{ width: '90px', paddingRight: '10px' }} className="actions-cell">
                    <TableActionButtons
                      viewTo={`/invoices/${invoice.invoiceId}`}
                      viewTitle="View Invoice Details"
                    />
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}

