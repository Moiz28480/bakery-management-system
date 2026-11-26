import { Paper, Typography, Stack } from '@mui/material';
import { useOrderDetailContext } from '../../context/OrderDetailContext';
import CalendarIcon from '../../assets/image/order-detail/calender.png';
import CreditCardIcon from '../../assets/image/svgs/credit-card.svg?react';
import TruckIcon from '../../assets/image/svgs/truck.svg?react';
import { StatusChip, InfoDetailRow } from '../common-components';

export default function OrderInfoCard() {
  const { orderInfo } = useOrderDetailContext();

  const details = [
    {
      id: 'deadline',
      label: 'Order Deadline',
      value: orderInfo.deadline,
      icon: CalendarIcon,
    },
    {
      id: 'payment',
      label: 'Payment Method',
      value: orderInfo.paymentMethod,
      icon: CreditCardIcon,
    },
    {
      id: 'delivery',
      label: 'Delivery Method',
      value: orderInfo.deliveryMethod,
      icon: TruckIcon,
    },
  ];

  return (
    <Paper variant="orderInfoCard">
      <Stack
        direction="row"
        sx={{
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '20px',
        }}
      >
        <Typography component="h2" className="panel-title">
          Order Information
        </Typography>
        <StatusChip status={orderInfo.status} />
      </Stack>

      {details.map((item) => (
        <InfoDetailRow
          key={item.id}
          icon={item.icon}
          label={item.label}
          value={item.value}
        />
      ))}

      <Stack spacing="4px" sx={{ marginTop: '18px', paddingTop: '14px' }}>
        <Typography
          sx={{
            fontSize: '0.8125rem',
            fontWeight: 700,
            color: '#071437',
          }}
        >
          Delivery Address
        </Typography>
        <Typography
          sx={{
            fontSize: '0.75rem',
            color: '#64748b',
            lineHeight: 1.4,
          }}
        >
          {orderInfo.deliveryAddress}
        </Typography>
      </Stack>
    </Paper>
  );
}

