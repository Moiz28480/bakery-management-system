import { Paper, Typography, Button, Stack, Box } from '@mui/material';
import { useCustomerDetailContext } from '../../context/CustomerDetailContext';
import ActionEditIcon from '../../assets/image/svgs/action-edit-pencil.svg?react';
import { TableActionButtons } from '../common-components';

export default function CustomerAddressesCard() {
  const {
    addresses,
    openAddAddressModal,
    openEditAddressModal,
    openDeleteAddressModal,
  } = useCustomerDetailContext();

  return (
    <Paper variant="customerDetailCard" sx={{ width: '100%', boxSizing: 'border-box' }}>
      <Typography component="h2" className="panel-title">
        Addresses
      </Typography>

      {/* ── Address Blocks ── */}
      <Box sx={{ display: 'flex', flexDirection: 'column' }}>
        {addresses.length === 0 ? (
          <Typography sx={{ fontSize: '0.8125rem', color: '#596279', py: 1 }}>
            No delivery addresses recorded for this customer.
          </Typography>
        ) : (
          addresses.map((item, index) => (
            <Box
              key={item.id || item.addressId || index}
              sx={{
                pt: index === 0 ? 0 : '16px',
                pb: index < addresses.length - 1 ? '16px' : 0,
                borderBottom: index < addresses.length - 1 ? '1px solid #f1f5f9' : 'none',
              }}
            >
              {/* Title & Action Icons Row */}
              <Stack
                direction="row"
                sx={{
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  mb: '6px',
                }}
              >
                <Typography sx={{ fontSize: '0.9375rem', fontWeight: 600, color: '#071437' }}>
                  {item.title}
                </Typography>
                <TableActionButtons
                  onEdit={() => openEditAddressModal(item)}
                  editTitle={`Edit ${item.title}`}
                  onDelete={() => openDeleteAddressModal(item)}
                  deleteTitle={`Delete ${item.title}`}
                />
              </Stack>

              {/* Address Text */}
              <Typography sx={{ fontSize: '0.8125rem', color: '#596279', lineHeight: 1.45 }}>
                {item.address}
              </Typography>
            </Box>
          ))
        )}
      </Box>

      {/* ── Add New Address Button ── */}
      <Button
        fullWidth
        startIcon={<ActionEditIcon width={14} height={14} style={{ color: '#e0533c', flexShrink: 0 }} />}
        onClick={openAddAddressModal}
        sx={{
          mt: '24px',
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
        Add New Address
      </Button>
    </Paper>
  );
}
