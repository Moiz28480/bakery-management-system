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
import { useCustomerListContext } from '../../context/CustomerListContext';
import { TableActionButtons } from '../common-components';

const CUSTOMER_COL_WIDTHS = ['40px', '140px', '200px', '160px', '140px', '170px', '120px', '110px'];

export default function CustomerListTable() {
  const {
    filteredCustomers,
    isLoading,
    isError,
    queryError,
    currentPage,
    pageSize,
    openDeleteCustomerModal,
  } = useCustomerListContext();

  return (
    <Box sx={{ width: '100%', mt: '8px' }}>
      <TableContainer className="orders-table-container">
        <Table className="orders-table">
          <Box component="colgroup">
            {CUSTOMER_COL_WIDTHS.map((width, idx) => (
              <Box component="col" key={idx} sx={{ width }} />
            ))}
          </Box>

          <TableHead>
            <TableRow>
              <TableCell style={{ width: '40px', paddingLeft: '10px' }}>#</TableCell>
              <TableCell style={{ width: '140px' }}>Customer</TableCell>
              <TableCell style={{ width: '200px' }}>Email Address</TableCell>
              <TableCell style={{ width: '160px' }}>Phone No</TableCell>
              <TableCell style={{ width: '140px' }}>VAT Number</TableCell>
              <TableCell style={{ width: '170px' }}>Peppol Address</TableCell>
              <TableCell style={{ width: '120px' }}>Created At</TableCell>
              <TableCell align="right" style={{ width: '110px', paddingRight: '12px' }}>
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
                  <Typography variant="body2">Loading customers from database...</Typography>
                </TableCell>
              </TableRow>
            ) : isError ? (
              /* ── 2. Error State ── */
              <TableRow>
                <TableCell colSpan={8} align="center" sx={{ py: 6, color: '#dc2626' }}>
                  <Typography variant="body2" sx={{ fontWeight: 500 }}>
                    {queryError || 'Unable to load customers. Please check your connection.'}
                  </Typography>
                </TableCell>
              </TableRow>
            ) : filteredCustomers.length === 0 ? (
              /* ── 3. Empty State ── */
              <TableRow>
                <TableCell colSpan={8} align="center" sx={{ py: 6, color: '#8e9baf' }}>
                  <Typography variant="body2">No customers found matching your search.</Typography>
                </TableCell>
              </TableRow>
            ) : (
              /* ── 4. Customer Rows ── */
              filteredCustomers.map((cust, idx) => {
                const customerId = cust.customerId || cust.id;
                const rowNumber = (currentPage - 1) * pageSize + idx + 1;

                return (
                  <TableRow key={customerId || idx}>
                    {/* 1. # */}
                    <TableCell style={{ width: '40px', paddingLeft: '10px', color: '#596279' }}>
                      {rowNumber}
                    </TableCell>

                    {/* 2. Customer Name (Color: #DB5942) */}
                    <TableCell style={{ width: '140px', color: '#DB5942', fontWeight: 500 }}>
                      {cust.name}
                    </TableCell>

                    {/* 3. Email Address (Color: #071437) */}
                    <TableCell style={{ width: '200px', color: '#071437', fontWeight: 400 }}>
                      {cust.email}
                    </TableCell>

                    {/* 4. Phone No (Color: #071437) */}
                    <TableCell style={{ width: '160px', color: '#071437', fontWeight: 400 }}>
                      {cust.phone}
                    </TableCell>

                    {/* 5. VAT Number (Color: #596279) */}
                    <TableCell style={{ width: '140px', color: '#596279', fontWeight: 400 }}>
                      {cust.vatNumber}
                    </TableCell>

                    {/* 6. Peppol Address (Color: #596279) */}
                    <TableCell style={{ width: '170px', color: '#596279', fontWeight: 400 }}>
                      {cust.peppolAddress}
                    </TableCell>

                    {/* 7. Created At (Color: #596279) */}
                    <TableCell style={{ width: '120px', color: '#596279', fontWeight: 400 }}>
                      {cust.createdAt}
                    </TableCell>

                    {/* 8. Actions (View, Edit, Delete) */}
                    <TableCell align="right" style={{ width: '110px', paddingRight: '12px' }} className="actions-cell">
                      <TableActionButtons
                        viewTo={`/customers/${customerId}`}
                        viewTitle="View Customer Details"
                        onEdit={() => {}}
                        editTitle="Edit Customer"
                        onDelete={() => openDeleteCustomerModal(cust)}
                        deleteTitle="Delete Customer"
                      />
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}
