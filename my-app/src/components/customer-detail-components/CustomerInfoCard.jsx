import { Paper, Typography, Button, Divider, Stack } from '@mui/material';
import { useCustomerDetailContext } from '../../context/CustomerDetailContext';
import { colors } from '../../context/theme';
import PersonIcon from '../../assets/image/svgs/person.svg?react';
import EnvelopeIcon from '../../assets/image/svgs/envelope-outline.svg?react';
import TelephoneIcon from '../../assets/image/svgs/telephone.svg?react';
import FileTextIcon from '../../assets/image/svgs/file-text.svg?react';
import GeoAltIcon from '../../assets/image/svgs/geo-alt.svg?react';
import ActionEditIcon from '../../assets/image/svgs/action-edit-pencil.svg?react';
import ActionDeleteIcon from '../../assets/image/svgs/action-delete-trash.svg?react';
import { InfoDetailRow } from '../common-components';

export default function CustomerInfoCard() {
  const { customer, openDeleteCustomerModal } = useCustomerDetailContext();

  const details = [
    {
      id: 'name',
      label: 'Name',
      value: customer.name,
      icon: PersonIcon,
      isHighlight: false,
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
      icon: TelephoneIcon,
      isHighlight: false,
    },
    {
      id: 'vat',
      label: 'VAT Number',
      value: customer.vat,
      icon: FileTextIcon,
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
    <Paper variant="customerDetailCard" sx={{ width: '100%', boxSizing: 'border-box' }}>
      <Typography component="h2" className="panel-title">
        Customer Information
      </Typography>

      {/* ── Detail Rows with Soft Peach Icons ── */}
      {details.map((item) => (
        <InfoDetailRow
          key={item.id}
          icon={item.icon}
          label={item.label}
          value={item.value}
        />
      ))}

      {/* ── Notes Section ── */}
      <Divider sx={{ mt: '20px', mb: '16px', borderColor: '#f1f5f9' }} />
      <Stack spacing="4px">
        <Typography sx={{ fontSize: '0.8125rem', fontWeight: 600, color: '#596279' }}>
          Notes
        </Typography>
        <Typography sx={{ fontSize: '0.8125rem', color: '#071437', lineHeight: 1.5 }}>
          {customer.notes}
        </Typography>
      </Stack>

      {/* ── Action Buttons ── */}
      <Stack direction="row" spacing="12px" useFlexGap sx={{ mt: '24px' }}>
        <Button
          startIcon={<ActionEditIcon width={14} height={14} style={{ color: '#e0533c', flexShrink: 0 }} />}
          onClick={() => {}}
          sx={{
            flex: 1,
            height: '40px',
            borderRadius: '50px',
            backgroundColor: '#fff5f2',
            color: '#e0533c',
            border: '1px solid #ffdcd2',
            fontWeight: 500,
            fontSize: '0.875rem',
            textTransform: 'none',
            '&:hover': {
              backgroundColor: '#feeae3',
              borderColor: '#fca99b',
            },
          }}
        >
          Edit
        </Button>
        <Button
          startIcon={<ActionDeleteIcon width={14} height={14} style={{ color: '#e0533c', flexShrink: 0 }} />}
          onClick={openDeleteCustomerModal}
          sx={{
            flex: 1,
            height: '40px',
            borderRadius: '50px',
            backgroundColor: '#fff5f2',
            color: '#e0533c',
            border: '1px solid #ffdcd2',
            fontWeight: 500,
            fontSize: '0.875rem',
            textTransform: 'none',
            '&:hover': {
              backgroundColor: '#feeae3',
              borderColor: '#fca99b',
              color: `${colors.badgeDangerText} !important`,
              '& svg path, & path': {
                fill: `${colors.badgeDangerText} !important`,
              },
            },
          }}
        >
          Delete
        </Button>
      </Stack>
    </Paper>
  );
}

