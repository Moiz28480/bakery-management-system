import {
  Paper,
  Typography,
  Box,
  TableContainer,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  IconButton,
  Button,
  Stack,
} from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { useOrderDetailContext } from '../../context/OrderDetailContext';
import DeleteIcon from '../../assets/image/svgs/action-delete-trash.svg?react';
import EditOrderBtnIcon from '../../assets/image/svgs/action-edit-pencil.svg?react';
import DeleteOrderBtnIcon from '../../assets/image/svgs/delete-order-btn.svg?react';

const mutedCellSx = {
  fontWeight: '400 !important',
  color: '#596279 !important',
};

const itemsTableColConfig = {
  1: { width: '25px', pl: '2px', pr: '2px', align: 'left' },
  2: { width: '247px', pl: '10px', pr: '12px', align: 'left' },
  3: { width: '120px', pl: '12px', pr: '12px', align: 'left' },
  4: { width: '120px', pl: '12px', pr: '12px', align: 'left' },
  5: { width: '120px', pl: '12px', pr: '12px', align: 'left' },
  6: { width: '120px', pl: '12px', pr: '12px', align: 'left' },
  7: { width: '120px', pl: '12px', pr: '14px', align: 'right' },
};

const getItemsTableColStyles = (isThead = false) => {
  const styles = {};
  for (const [col, conf] of Object.entries(itemsTableColConfig)) {
    styles[`&:nth-of-type(${col})`] = {
      width: conf.width,
      minWidth: conf.width,
      maxWidth: conf.width,
      paddingLeft: `${conf.pl} !important`,
      paddingRight: `${conf.pr} !important`,
      textAlign: conf.align,
      ...(isThead ? {} : (col === '1' ? { color: '#596279 !important', fontSize: '0.8125rem', fontWeight: 400 } : {})),
    };
  }
  return styles;
};

const itemsTableSx = {
  width: '100%',
  borderCollapse: 'separate',
  borderSpacing: 0,
  tableLayout: 'fixed',
  minWidth: '872px',
  '& thead th': {
    color: '#596279 !important',
    fontSize: '0.78125rem',
    fontWeight: 500,
    paddingTop: '10px !important',
    paddingBottom: '14px !important',
    borderBottom: '1px dashed #B2B6C1 !important',
    whiteSpace: 'nowrap !important',
    wordBreak: 'keep-all !important',
    verticalAlign: 'middle',
    '& *': {
      whiteSpace: 'nowrap !important',
    },
    ...getItemsTableColStyles(true),
  },
  '& tbody tr': {
    height: '48px !important',
    '&:hover': {
      backgroundColor: '#f8fafc',
    },
  },
  '& tbody tr td': {
    height: '48px !important',
    paddingTop: '14px !important',
    paddingBottom: '14px !important',
    borderBottom: '1px solid #dedfe0 !important',
    fontSize: '0.84375rem',
    color: '#596279',
    verticalAlign: 'middle !important',
    whiteSpace: 'nowrap !important',
    wordBreak: 'keep-all !important',
    '& *': {
      whiteSpace: 'nowrap !important',
    },
    ...getItemsTableColStyles(false),
  },
  '& tbody tr:last-of-type': {
    height: 'auto !important',
    '&:hover': {
      backgroundColor: 'transparent !important',
    },
    '& td': {
      height: 'auto !important',
      paddingTop: '10px !important',
      paddingBottom: '10px !important',
      borderBottom: 'none !important',
      borderTop: 'none !important',
      border: 'none !important',
      fontSize: '0.84375rem !important',
    },
  },
};

const actionOrderBtnSx = (theme) => ({
  height: '42px',
  padding: '0 24px',
  borderRadius: '50px',
  backgroundColor: '#db5942',
  color: '#ffffff !important',
  border: 'none',
  fontSize: '0.84375rem',
  fontWeight: 500,
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '8px',
  cursor: 'pointer',
  textDecoration: 'none',
  boxShadow: 'none',
  transition: 'all 0.2s ease',
  '&:hover': {
    backgroundColor: '#c84c36',
    color: '#ffffff !important',
  },
  [theme.breakpoints.down('sm')]: {
    width: '100%',
  },
  '& svg': {
    width: '16px',
    height: '16px',
    flexShrink: 0,
    verticalAlign: 'middle',
  },
});

export default function OrderItemsDetailCard() {
  const {
    items,
    totalCharges,
    openDeleteOrderModal,
    openDeleteItemModal,
  } = useOrderDetailContext();

  return (
    <Paper variant="orderItemsDetailCard">
      <Box>
        <Typography component="h2" className="panel-title">
          Order Items
        </Typography>

        <TableContainer sx={{ width: '100%', overflowX: 'auto' }}>
          <Table sx={itemsTableSx}>
            <TableHead>
              <TableRow>
                <TableCell>#</TableCell>
                <TableCell>Item Name</TableCell>
                <TableCell>Quantity</TableCell>
                <TableCell>Per Item Price</TableCell>
                <TableCell>VAT Rate</TableCell>
                <TableCell>Total Price</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {items.map((item, idx) => (
                <TableRow key={item.id}>
                  <TableCell>{idx + 1}</TableCell>
                  <TableCell
                    sx={{
                      color: '#e0533c !important',
                      fontWeight: '400 !important',
                    }}
                  >
                    {item.name}
                  </TableCell>
                  <TableCell
                    sx={{
                      fontWeight: '400 !important',
                      color: '#071437 !important',
                    }}
                  >
                    {item.quantity}
                  </TableCell>
                  <TableCell sx={mutedCellSx}>{item.price}</TableCell>
                  <TableCell sx={mutedCellSx}>{item.vatRate}</TableCell>
                  <TableCell
                    sx={{
                      fontWeight: '500 !important',
                      color: '#071437 !important',
                    }}
                  >
                    {item.total}
                  </TableCell>
                  <TableCell align="right">
                    <IconButton
                      className="action-delete"
                      size="small"
                      onClick={() => openDeleteItemModal(item)}
                      title="Delete Item"
                    >
                      <DeleteIcon width={18} height={18} />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}

              {/* Total Charges Row */}
              <TableRow>
                <TableCell />
                <TableCell
                  sx={{
                    color: '#e0533c !important',
                    fontWeight: '400 !important',
                    fontSize: '0.84375rem !important',
                  }}
                >
                  Total Charges
                </TableCell>
                <TableCell />
                <TableCell />
                <TableCell />
                <TableCell
                  sx={{
                    '&&&': {
                      fontSize: '0.875rem !important',
                      fontWeight: '500 !important',
                      color: '#071437 !important',
                    },
                  }}
                >
                  {totalCharges}
                </TableCell>
                <TableCell />
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>
      </Box>

      {/* Footer Action Buttons */}
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing="14px"
        useFlexGap
        sx={{
          alignItems: 'center',
          justifyContent: { xs: 'stretch', sm: 'flex-end' },
          marginTop: '32px',
          width: '100%',
        }}
      >
        <Button
          component={RouterLink}
          to="/create-order"
          startIcon={<EditOrderBtnIcon width={12} height={12} style={{ color: '#ffffff', flexShrink: 0 }} />}
          sx={(theme) => ({
            ...actionOrderBtnSx(theme),
            '& .MuiButton-startIcon': { margin: 0 },
          })}
        >
          Edit Order
        </Button>

        <Button
          onClick={openDeleteOrderModal}
          startIcon={<DeleteOrderBtnIcon width={17} height={17} style={{ color: '#ffffff', flexShrink: 0 }} />}
          sx={(theme) => ({
            ...actionOrderBtnSx(theme),
            '& .MuiButton-startIcon': { margin: 0 },
          })}
        >
          Delete Order
        </Button>
      </Stack>
    </Paper>
  );
}

