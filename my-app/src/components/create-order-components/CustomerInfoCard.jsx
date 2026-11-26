import {
  Paper,
  Typography,
  Box,
  Stack,
  FormControl,
  FormLabel,
  Select,
  MenuItem,
  RadioGroup,
  FormControlLabel,
  Radio,
  TextField,
  InputAdornment,
} from '@mui/material';
import { useCreateOrderContext } from '../../context/CreateOrderContext';
import CalendarIcon from '../../assets/image/svgs/fi_calendar.svg?react';
import DropdownChevronIcon from '../../assets/image/svgs/dropdown-chevron.svg?react';

const addressDetailsMap = {
  'Office Address': 'Avenue Louise 123, Building B, Apartment 24, 1050 Brussels, Belgium',
  'Biling Address': 'Avenue Louise 123, Building B, Apartment 24, 1050 Brussels, Belgium',
  'Billing Address': 'Avenue Louise 123, Building B, Apartment 24, 1050 Brussels, Belgium',
  'Home Address': 'Avenue Louise 123, Building B, Apartment 24, 1050 Brussels, Belgium',
};

const getDeliveryRadioPillSx = (isActive, minWidthMd) => (theme) => ({
  height: '40px',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '8px',
  padding: '0 16px',
  marginLeft: '0 !important',
  marginRight: '0 !important',
  borderRadius: '50px',
  border: isActive ? '1px solid #FFE0D4  !important' : '1px solid #E6E8EB',
  backgroundColor: isActive ? '#FBEEEC !important' : '#ffffff',
  color: isActive ? '#e0533c !important' : '#071437',
  cursor: 'pointer',
  userSelect: 'none',
  transition: 'all 0.2s ease',
  boxSizing: 'border-box',
  minWidth: minWidthMd,
  [theme.breakpoints.down('md')]: {
    width: '100%',
  },
  '& .MuiFormControlLabel-label': {
    fontSize: '0.84375rem',
    fontWeight: 500,
    color: 'inherit',
    lineHeight: 'normal',
  },
  ...(!isActive && {
    '&:hover': {
      borderColor: '#FFE0D4 !important',
      backgroundColor: '#fbeeec !important',
    },
  }),
});

const getRadioDotSx = (isActive) => ({
  width: '16px',
  height: '16px',
  minWidth: '16px',
  minHeight: '16px',
  borderRadius: '50%',
  border: isActive ? '4.5px solid #e0533c !important' : '2px solid #596279',
  backgroundColor: '#ffffff !important',
  boxShadow: 'none !important',
  display: 'inline-block',
  position: 'relative',
  boxSizing: 'border-box',
  transition: 'all 0.2s ease',
});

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

export default function CustomerInfoCard() {
  const {
    customer,
    setCustomer,
    deliveryMethod,
    setDeliveryMethod,
    deliveryAddress,
    setDeliveryAddress,
    deliveryAddressText,
    availableCustomers,
    availableAddresses,
    orderDeadline,
    setOrderDeadline,
    paymentMethod,
    setPaymentMethod,
    orderStatus,
    setOrderStatus,
  } = useCreateOrderContext();

  const isPickup = deliveryMethod === 'pickup';
  const isDelivery = deliveryMethod === 'delivery';

  const radioControl = (
    <Radio
      disableRipple
      sx={{ p: 0 }}
      icon={<Box component="span" sx={getRadioDotSx(false)} />}
      checkedIcon={<Box component="span" sx={getRadioDotSx(true)} />}
    />
  );

  return (
    <Paper variant="customerInfoCard" elevation={0}>
      <Typography component="h2" className="panel-title">
        Customer Information
      </Typography>

      <Stack component="form" spacing="16px" useFlexGap onSubmit={(e) => e.preventDefault()}>
        {/* ── Field 1: Select Customer ── */}
        <FormControl fullWidth sx={{ minHeight: '70px' }}>
          <FormLabel className="form-label-custom" htmlFor="order-customer-select">
            Select Customer
          </FormLabel>
          <Select
            id="order-customer-select"
            className="custom-select-pill"
            fullWidth
            displayEmpty
            value={customer}
            onChange={(e) => setCustomer(e.target.value)}
            IconComponent={DropdownChevronIcon}
            renderValue={(selected) => {
              if (!selected) {
                return (
                  <Typography component="span" sx={{ color: '#8D93A3', fontSize: '0.84375rem' }}>
                    Search by name or phone No.
                  </Typography>
                );
              }
              const found = availableCustomers.find(
                (c) => String(c.customerId) === String(selected) || c.label === selected
              );
              return found ? found.label : selected;
            }}
            MenuProps={selectMenuProps}
          >
            <MenuItem value="" disabled sx={{ display: 'none' }}>
              Search by name or phone No.
            </MenuItem>
            {availableCustomers.map((cust) => (
              <MenuItem key={cust.customerId} value={cust.customerId}>
                {cust.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        {/* ── Field 2: Delivery Method ── */}
        <FormControl fullWidth sx={{ minHeight: '70px' }}>
          <FormLabel className="form-label-custom" id="delivery-method-label">
            Delivery Method
          </FormLabel>
          <RadioGroup
            row
            aria-labelledby="delivery-method-label"
            name="deliveryMethod"
            value={deliveryMethod}
            onChange={(e) => setDeliveryMethod(e.target.value)}
            sx={(theme) => ({
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              minHeight: '44px',
              [theme.breakpoints.down('md')]: {
                flexDirection: 'column',
                alignItems: 'stretch',
                gap: '8px',
              },
            })}
          >
            <FormControlLabel
              value="pickup"
              control={radioControl}
              label="📦 Pickup"
              sx={getDeliveryRadioPillSx(isPickup, '115px')}
            />
            <FormControlLabel
              value="delivery"
              control={radioControl}
              label="🚚 Delivery"
              sx={getDeliveryRadioPillSx(isDelivery, '130px')}
            />
          </RadioGroup>
        </FormControl>

        {/* ── Field 3: Select Delivery Address ── */}
        <FormControl fullWidth sx={{ minHeight: '70px' }}>
          <FormLabel className="form-label-custom" htmlFor="order-address-select">
            Select Delivery Address
          </FormLabel>
          <Select
            id="order-address-select"
            className="custom-select-pill"
            fullWidth
            displayEmpty
            value={deliveryAddress}
            onChange={(e) => setDeliveryAddress(e.target.value)}
            IconComponent={DropdownChevronIcon}
            disabled={isPickup}
            renderValue={(selected) => {
              if (!selected) {
                return (
                  <Typography component="span" sx={{ color: '#8D93A3', fontSize: '0.84375rem' }}>
                    {isPickup ? 'Store Pickup (No address required)' : 'Select an address...'}
                  </Typography>
                );
              }
              return selected;
            }}
            MenuProps={selectMenuProps}
          >
            <MenuItem value="" disabled sx={{ display: 'none' }}>
              {isPickup ? 'Store Pickup (No address required)' : 'Select an address...'}
            </MenuItem>
            {availableAddresses.map((addr) => (
              <MenuItem key={addr.id} value={addr.type}>
                {addr.type}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        {/* ── Address Info Stack ── */}
        <Stack spacing="4px" useFlexGap sx={{ pt: '8px' }}>
          <Typography
            sx={{
              fontSize: '0.84375rem',
              fontWeight: 700,
              color: '#071437 !important',
            }}
          >
            {isPickup ? 'Store Pickup' : (deliveryAddress || 'Office Address')}{' '}
            <Typography
              component="span"
              sx={{
                fontSize: '0.84375rem',
                color: '#e0533c !important',
                fontWeight: 500,
                ml: '4px',
              }}
            >
              Selected
            </Typography>
          </Typography>
          <Typography
            sx={{
              fontSize: '0.78125rem',
              color: '#596279 !important',
              lineHeight: 1.45,
            }}
          >
            {isPickup
              ? 'Customer will pick up items directly in store.'
              : (deliveryAddressText || addressDetailsMap[deliveryAddress] || addressDetailsMap['Office Address'])}
          </Typography>
        </Stack>

        {/* ── Field 4: Select Order Deadline ── */}
        <FormControl fullWidth sx={{ minHeight: '70px' }}>
          <FormLabel className="form-label-custom" htmlFor="order-deadline-input">
            Select Order Deadline
          </FormLabel>
          <TextField
            id="order-deadline-input"
            fullWidth
            placeholder="Select delivery date & time"
            value={orderDeadline}
            onChange={(e) => setOrderDeadline(e.target.value)}
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end" sx={{ mr: 0, ml: '8px', pointerEvents: 'none' }}>
                    <CalendarIcon width={15} height={15} style={{ color: '#071437', flexShrink: 0 }} />
                  </InputAdornment>
                ),
              },
            }}
            sx={{
              '& .MuiOutlinedInput-root': {
                height: '44px',
                borderRadius: '50px',
                backgroundColor: '#ffffff',
                paddingLeft: '16px',
                paddingRight: '16px',
                transition: 'border-color 0.2s ease, border-width 0.2s ease, background-color 0.2s ease',
                '& fieldset': {
                  borderColor: '#cbd5e1',
                  borderWidth: '1.2px',
                  transition: 'border-color 0.2s ease, border-width 0.2s ease',
                },
                '&:hover': {
                  backgroundColor: '#fffdfcff',
                  '& fieldset': {
                    borderColor: '#FFE0D4 !important',
                    borderWidth: '2px !important',
                  },
                },
                '&.Mui-focused': {
                  backgroundColor: '#fffdfcff',
                  boxShadow: 'none',
                  '& fieldset': {
                    borderColor: '#FFE0D4 !important',
                    borderWidth: '2px !important',
                  },
                },
              },
              '& .MuiOutlinedInput-input': {
                height: '44px',
                padding: 0,
                fontSize: '0.84375rem',
                fontWeight: 400,
                color: '#071437',
                '&::placeholder': {
                  color: '#8D93A3',
                  fontSize: '0.84375rem',
                  fontWeight: 400,
                  opacity: 1,
                },
              },
            }}
          />
        </FormControl>

        {/* ── Field 5: Select Payment Method ── */}
        <FormControl fullWidth sx={{ minHeight: '70px' }}>
          <FormLabel className="form-label-custom" htmlFor="order-payment-select">
            Select Payment Method
          </FormLabel>
          <Select
            id="order-payment-select"
            className="custom-select-pill"
            fullWidth
            displayEmpty
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
            IconComponent={DropdownChevronIcon}
            renderValue={(selected) => {
              if (!selected) {
                return (
                  <Typography component="span" sx={{ color: '#8D93A3', fontSize: '0.84375rem' }}>
                    Select how the customer will pay...
                  </Typography>
                );
              }
              return selected;
            }}
            MenuProps={selectMenuProps}
          >
            <MenuItem value="" disabled sx={{ display: 'none' }}>
              Select how the customer will pay...
            </MenuItem>
            <MenuItem value="Paid (Cash/Card)">Paid (Cash/Card)</MenuItem>
            <MenuItem value="Cash">Cash</MenuItem>
            <MenuItem value="On Invoice">On Invoice</MenuItem>
            <MenuItem value="Pending">Pending</MenuItem>
          </Select>
        </FormControl>

        {/* ── Field 6: Select Order Status ── */}
        <FormControl fullWidth sx={{ minHeight: '70px' }}>
          <FormLabel className="form-label-custom" htmlFor="order-status-select">
            Select Order Status
          </FormLabel>
          <Select
            id="order-status-select"
            className="custom-select-pill"
            fullWidth
            displayEmpty
            value={orderStatus}
            onChange={(e) => setOrderStatus(e.target.value)}
            IconComponent={DropdownChevronIcon}
            renderValue={(selected) => {
              if (!selected) {
                return (
                  <Typography component="span" sx={{ color: '#8D93A3', fontSize: '0.84375rem' }}>
                    Select the current status of the order...
                  </Typography>
                );
              }
              return selected;
            }}
            MenuProps={selectMenuProps}
          >
            <MenuItem value="" disabled sx={{ display: 'none' }}>
              Select the current status of the order...
            </MenuItem>
            <MenuItem value="Pending">Pending</MenuItem>
            <MenuItem value="In Progress">In Progress</MenuItem>
            <MenuItem value="Completed">Completed</MenuItem>
          </Select>
        </FormControl>
      </Stack>
    </Paper>
  );
}
