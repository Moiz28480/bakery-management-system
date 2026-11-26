import {
  Paper,
  Typography,
  Box,
  Stack,
  FormControl,
  FormLabel,
  Select,
  MenuItem,
  IconButton,
  Button,
  TableContainer,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
} from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { useCreateOrderContext } from '../../context/CreateOrderContext';
import MinusIcon from '../../assets/image/svgs/minus.svg?react';
import PlusQtyIcon from '../../assets/image/svgs/plus-qty.svg?react';
import DeleteIcon from '../../assets/image/svgs/action-delete-trash.svg?react';
import DropdownChevronIcon from '../../assets/image/svgs/dropdown-chevron.svg?react';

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
    height: '52px !important',
    '&:hover': {
      backgroundColor: '#f8fafc',
    },
  },
  '& tbody tr td': {
    height: '52px !important',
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
      paddingTop: '24px !important',
      paddingBottom: '24px !important',
      borderBottom: 'none !important',
      borderTop: 'none !important',
      border: 'none !important',
      fontSize: '0.84375rem !important',
    },
  },
};

const qtyBtnSx = {
  width: '44px',
  height: '44px',
  minWidth: '44px',
  borderRadius: '50% !important',
  border: '2px solid #d2d7e4',
  backgroundColor: '#ffffff',
  color: '#071437',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer',
  margin: '-1px',
  padding: 0,
  transition: 'all 0.15s ease',
  userSelect: 'none',
  boxSizing: 'border-box',
  '& .MuiTouchRipple-root': {
    display: 'none',
  },
  '& svg': {
    flexShrink: 0,
    pointerEvents: 'none',
  },
  '& svg rect, & rect': {
    fill: 'currentColor',
    transition: 'fill 0.15s ease',
  },
  '& svg path, & path': {
    stroke: 'currentColor',
    transition: 'stroke 0.15s ease',
  },
  '&:hover': {
    backgroundColor: '#fbeeec !important',
    borderColor: '#eeb3a8 !important',
    color: '#DB5942 !important',
    '& svg rect, & rect': {
      fill: '#DB5942 !important',
    },
    '& svg path, & path': {
      stroke: '#DB5942 !important',
    },
  },
  '&:active, &.active': {
    backgroundColor: '#DB5942 !important',
    borderColor: '#DB5942 !important',
    color: '#ffffff !important',
    '& svg rect, & rect': {
      fill: '#ffffff !important',
    },
    '& svg path, & path': {
      stroke: '#ffffff !important',
    },
  },
};

// Scrollable MenuProps for dropdowns: ensures items list is scrollable with a sleek custom scrollbar
const selectMenuProps = {
  PaperProps: {
    sx: {
      maxHeight: 200,
      overflowY: 'auto',
      borderRadius: '12px',
      boxShadow: '0px 8px 24px rgba(0, 0, 0, 0.12)',
      mt: '4px',
      '& .MuiMenuItem-root': {
        fontSize: '0.84375rem',
        minHeight: '40px',
        padding: '8px 16px',
        color: '#071437',
        '&:hover': {
          backgroundColor: '#fbeeec',
          color: '#e0533c',
        },
        '&.Mui-selected': {
          backgroundColor: '#fbeeec !important',
          color: '#e0533c !important',
          fontWeight: 600,
          '&:hover': {
            backgroundColor: '#f8ded7 !important',
          },
        },
      },
      '&::-webkit-scrollbar': {
        width: '6px',
      },
      '&::-webkit-scrollbar-track': {
        background: '#f8fafc',
        borderRadius: '10px',
      },
      '&::-webkit-scrollbar-thumb': {
        background: '#d1d5db',
        borderRadius: '10px',
      },
      '&::-webkit-scrollbar-thumb:hover': {
        background: '#9ca3af',
      },
    },
  },
};

export default function OrderItemsCard() {
  const {
    availableItems,
    selectedItemName,
    setSelectedItemName,
    quantity,
    increaseQty,
    decreaseQty,
    addItem,
    orderItems,
    confirmDeleteItem,
    totalCharges,
    handleSaveOrder,
    isSaving,
    formError,
  } = useCreateOrderContext();

  return (
    <Paper variant="orderItemsCard" elevation={0}>
      <Box>
        <Typography component="h2" className="panel-title">
          Order Items
        </Typography>

        {/* ── Top Controls Row ── */}
        <Stack
          direction="row"
          useFlexGap
          sx={(theme) => ({
            width: '100%',
            minHeight: '70px',
            alignItems: 'flex-end',
            gap: '20px',
            marginBottom: '24px',
            [theme.breakpoints.down('md')]: {
              flexWrap: 'wrap',
              height: 'auto',
              gap: '12px',
            },
          })}
        >
          {/* Select Items Block */}
          <FormControl
            sx={(theme) => ({
              flex: 1,
              minWidth: '200px',
              minHeight: '70px',
              [theme.breakpoints.down('md')]: {
                width: '100%',
                flex: '1 1 100%',
              },
            })}
          >
            <FormLabel className="form-label-custom" htmlFor="order-item-select">
              Select Items
            </FormLabel>
            <Select
              id="order-item-select"
              className="custom-select-pill"
              fullWidth
              displayEmpty
              value={selectedItemName}
              onChange={(e) => setSelectedItemName(e.target.value)}
              IconComponent={DropdownChevronIcon}
              renderValue={(selected) => {
                if (!selected) {
                  return (
                    <Typography component="span" sx={{ color: '#8D93A3', fontSize: '0.84375rem' }}>
                      Search Item by Id, Name
                    </Typography>
                  );
                }
                const found = availableItems.find(
                  (it) => it.name === selected || String(it.id) === String(selected)
                );
                return found ? `${found.name} ($${Number(found.price).toFixed(2)})` : selected;
              }}
              MenuProps={selectMenuProps}
            >
              <MenuItem value="" disabled sx={{ display: 'none' }}>
                Search Item by Id, Name
              </MenuItem>
              {availableItems.map((item) => (
                <MenuItem key={item.id} value={item.name}>
                  {item.name} (${Number(item.price).toFixed(2)})
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* Quantity Counter Block */}
          <FormControl
            sx={{
              width: '140px',
              minWidth: '140px',
              flexShrink: 0,
              minHeight: '70px',
            }}
          >
            <FormLabel className="form-label-custom" id="order-qty-label">
              Quantity
            </FormLabel>
            <Stack
              direction="row"
              aria-labelledby="order-qty-label"
              sx={{
                alignItems: 'center',
                justifyContent: 'space-between',
                width: '140px',
                height: '44px',
                border: '1px solid #d2d7e4',
                borderRadius: '50px',
                padding: 0,
                backgroundColor: '#ffffff',
                position: 'relative',
                boxSizing: 'border-box',
              }}
            >
              <IconButton
                type="button"
                className="qty-btn"
                sx={qtyBtnSx}
                aria-label="Decrease quantity"
                onClick={decreaseQty}
                disableRipple
              >
                <MinusIcon width={12} height={2} style={{ color: 'inherit', flexShrink: 0 }} />
              </IconButton>
              <Typography
                component="span"
                sx={{
                  flex: 1,
                  textAlign: 'center',
                  fontSize: '0.875rem',
                  fontWeight: 500,
                  color: '#83899b',
                  letterSpacing: '0.5px',
                  userSelect: 'none',
                }}
              >
                {String(quantity).padStart(2, '0')}
              </Typography>
              <IconButton
                type="button"
                className="qty-btn"
                sx={qtyBtnSx}
                aria-label="Increase quantity"
                onClick={increaseQty}
                disableRipple
              >
                <PlusQtyIcon width={12} height={12} style={{ color: 'inherit', flexShrink: 0 }} />
              </IconButton>
            </Stack>
          </FormControl>

          {/* Add Item Button Block */}
          <Stack
            direction="row"
            sx={(theme) => ({
              alignItems: 'flex-end',
              justifyContent: 'flex-end',
              width: '180px',
              minWidth: '180px',
              flexShrink: 0,
              height: '70px',
              [theme.breakpoints.down('md')]: {
                width: '100%',
                height: 'auto',
                justifyContent: 'stretch',
              },
            })}
          >
            <Button
              type="button"
              disableElevation
              onClick={addItem}
              sx={(theme) => ({
                width: '180px !important',
                minWidth: '180px !important',
                height: '44px !important',
                padding: '0 !important',
                borderRadius: '50px',
                backgroundColor: '#fbeeec !important',
                color: '#e0533c !important',
                border: 'none',
                fontSize: '0.875rem',
                fontWeight: 500,
                gap: '8px',
                whiteSpace: 'nowrap',
                '&:hover': {
                  backgroundColor: '#f8ded7 !important',
                  color: '#cc4530 !important',
                },
                [theme.breakpoints.down('md')]: {
                  width: '100% !important',
                },
              })}
            >
              + Add Item
            </Button>
          </Stack>
        </Stack>

        {/* ── Items Table Container ── */}
        <TableContainer sx={{ width: '100%', minHeight: '294px', overflowX: 'auto' }}>
          <Table sx={itemsTableSx}>
            <TableHead>
              <TableRow>
                <TableCell>#</TableCell>
                <TableCell>Item Name</TableCell>
                <TableCell>Quantity</TableCell>
                <TableCell>Per Item Price</TableCell>
                <TableCell>VAT Rate</TableCell>
                <TableCell>Total Price</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {orderItems.map((item, index) => (
                <TableRow key={item.id}>
                  <TableCell>{index + 1}</TableCell>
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
                  <TableCell>${Number(item.price).toFixed(2)}</TableCell>
                  <TableCell>{item.vat}</TableCell>
                  <TableCell
                    sx={{
                      fontWeight: '500 !important',
                      color: '#071437 !important',
                    }}
                  >
                    {item.displayTotal || `$${Number(item.total).toFixed(2)}`}
                  </TableCell>
                  <TableCell>
                    <IconButton
                      type="button"
                      className="action-delete"
                      onClick={() => confirmDeleteItem(item)}
                      title="Delete"
                      sx={{
                        p: 0,
                        '&:hover': { backgroundColor: 'transparent' },
                      }}
                    >
                      <DeleteIcon width={18} height={18} style={{ color: 'currentColor', flexShrink: 0 }} />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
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
                  ${totalCharges}
                </TableCell>
                <TableCell />
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>

        {formError && (
          <Typography
            sx={{
              color: '#dc2626',
              fontSize: '0.84375rem',
              mt: '12px',
              fontWeight: 500,
              textAlign: { xs: 'left', md: 'right' },
            }}
          >
            {formError}
          </Typography>
        )}
      </Box>

      {/* ── Action Buttons Footer ── */}
      <Stack
        direction={{ xs: 'column', md: 'row' }}
        spacing={{ xs: '10px', md: '14px' }}
        useFlexGap
        sx={{
          justifyContent: 'flex-end',
          alignItems: { xs: 'stretch', md: 'center' },
          width: '100%',
          minHeight: '44px',
          mt: { xs: '16px', md: '24px' },
        }}
      >
        <Button
          component={RouterLink}
          to="/orders-list"
          disableElevation
          sx={(theme) => ({
            width: '133px !important',
            minWidth: '133px !important',
            height: '44px !important',
            borderRadius: '50px',
            backgroundColor: '#eef2f6 !important',
            color: '#071437 !important',
            border: 'none',
            fontSize: '0.84375rem',
            fontWeight: 500,
            '&:hover': {
              backgroundColor: '#e2e8f0 !important',
              color: '#071437 !important',
            },
            [theme.breakpoints.down('md')]: {
              width: '100% !important',
              height: '42px !important',
            },
          })}
        >
          Cancel
        </Button>
        <Button
          type="button"
          onClick={handleSaveOrder}
          disabled={isSaving}
          disableElevation
          sx={(theme) => ({
            width: '187px !important',
            minWidth: '187px !important',
            height: '44px !important',
            borderRadius: '50px',
            backgroundColor: '#d8563f !important',
            color: '#ffffff !important',
            border: 'none',
            fontSize: '0.84375rem',
            fontWeight: 500,
            boxShadow: 'none !important',
            '&:hover': {
              backgroundColor: '#cc4530 !important',
            },
            '&.Mui-disabled': {
              backgroundColor: '#e08a79 !important',
              color: '#ffffff !important',
            },
            [theme.breakpoints.down('md')]: {
              width: '100% !important',
              height: '42px !important',
            },
          })}
        >
          {isSaving ? 'Saving...' : 'Save changes'}
        </Button>
      </Stack>
    </Paper>
  );
}
