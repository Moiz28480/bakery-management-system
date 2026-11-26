import { Paper, Typography } from '@mui/material';
import { useOrderDetailContext } from '../../context/OrderDetailContext';
import IdCardIcon from '../../assets/image/order-detail/id-card.png';
import EnvelopeIcon from '../../assets/image/svgs/envelope-outline.svg?react';
import PhoneCallIcon from '../../assets/image/order-detail/fi_phone-call.png';
import VatNumberIcon from '../../assets/image/order-detail/VAT Number.png';
import GeoAltIcon from '../../assets/image/svgs/geo-alt.svg?react';
import { InfoDetailRow } from '../common-components';

export default function CustomerDetailCard() {
  const { customer } = useOrderDetailContext();

  const details = [
    {
      id: 'name',
      label: 'Name',
      value: customer.name,
      icon: IdCardIcon,
      isHighlight: true,
    },
    {
      id: 'email',
      label: 'Email Address',
      value: customer.email,
      icon: EnvelopeIcon,
      isHighlight: false,
    },
    {
      id: 'phone',
      label: 'Phone Number',
      value: customer.phone,
      icon: PhoneCallIcon,
      isHighlight: false,
    },
    {
      id: 'vat',
      label: 'VAT Number',
      value: customer.vat,
      icon: VatNumberIcon,
      isHighlight: false,
    },
    {
      id: 'peppol',
      label: 'Peppol Address',
      value: customer.peppol,
      icon: GeoAltIcon,
      isHighlight: false,
    },
  ];

  return (
    <Paper variant="customerDetailCard">
      <Typography component="h2" className="panel-title">
        Customer Information
      </Typography>

      {details.map((item) => (
        <InfoDetailRow
          key={item.id}
          icon={item.icon}
          label={item.label}
          value={item.value}
          isHighlight={item.isHighlight}
        />
      ))}
    </Paper>
  );
}

