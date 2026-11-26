import {
  Grid,
  Stack,
  Typography,
  TableContainer,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Button,
  Box,
} from '@mui/material';
import { useInvoiceDetailContext } from '../../context/InvoiceDetailContext';
import { colors } from '../../context/theme';
import bmsInvoiceLogo from '../../assets/image/common/bms-invoice-logo.png';
import PrintIcon from '../../assets/image/svgs/print.svg?react';
import CheckCircleIcon from '../../assets/image/svgs/check-circle.svg?react';
import { StatusChip } from '../common-components';

const metaItemSx = {
  display: 'flex',
  flexDirection: 'column',
  gap: '4px',
};

const metaLabelSx = {
  fontSize: '0.78125rem',
  color: colors.grey,
  fontWeight: 400,
};

const metaValueSx = {
  fontSize: '0.875rem',
  color: colors.dark,
  fontWeight: 500,
  display: 'inline-flex',
  alignItems: 'center',
  flexWrap: 'wrap',
  gap: '6px',
};

const mutedColSx = {
  color: `${colors.grey} !important`,
  fontWeight: 400,
};

export default function InvoiceDetailMainCard() {
  const {
    invoice,
    items,
    grandTotal,
    togglePaidStatus,
    handlePrintInvoice,
    isMarkingPaid,
  } = useInvoiceDetailContext();

  const isPaid = invoice.status === 'PAID';

  return (
    <Stack
      spacing={{ xs: '20px', sm: '30px' }}
      useFlexGap
      sx={(theme) => ({
        flex: 1,
        width: '100%',
        maxWidth: '100%',
        minWidth: 0,
        overflow: 'hidden',
        [theme.breakpoints.down('lg')]: {
          flex: 'none',
        },
      })}
    >
      {/* ── Top Brand & Status Row ── */}
      <Stack
        direction="row"
        spacing="10px"
        useFlexGap
        sx={{
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          minHeight: '48px',
        }}
      >
        <Stack
          direction="row"
          spacing="12px"
          useFlexGap
          sx={{ display: 'inline-flex', alignItems: 'center' }}
        >
          <Box
            component="img"
            src={bmsInvoiceLogo}
            alt="BMS"
            sx={{
              width: '42px',
              height: '48px',
              objectFit: 'contain',
              display: 'block',
              flexShrink: 0,
            }}
          />
          <Typography
            component="h2"
            sx={(theme) => ({
              fontSize: '1.25rem',
              fontWeight: 600,
              color: colors.dark,
              lineHeight: 1.25,
              margin: 0,
              [theme.breakpoints.down('sm')]: {
                fontSize: '1.0625rem',
              },
            })}
          >
            Invoice{' '}
            <Typography
              component="span"
              sx={{
                fontSize: 'inherit',
                lineHeight: 'inherit',
                color: colors.main,
                fontWeight: 500,
              }}
            >
              {invoice.invoiceNumber}
            </Typography>
          </Typography>
        </Stack>

        <StatusChip status={invoice.status} />
      </Stack>

      {/* ── Customer Greeting ── */}
      <Stack spacing="4px" useFlexGap>
        <Typography
          sx={{
            fontSize: '0.9375rem',
            fontWeight: 600,
            color: colors.dark,
            lineHeight: 1.35,
          }}
        >
          Dear{' '}
          <Typography
            component="span"
            sx={{
              fontSize: 'inherit',
              lineHeight: 'inherit',
              color: colors.main,
              fontWeight: 500,
            }}
          >
            {invoice.customerName}
          </Typography>
        </Typography>
        <Typography
          sx={{
            fontSize: '0.8125rem',
            color: colors.grey,
            fontWeight: 400,
            lineHeight: 1.4,
          }}
        >
          {invoice.greetingSubtitle}
        </Typography>
      </Stack>

      {/* ── 4-Column Invoice Metadata Strip ── */}
      <Grid
        container
        spacing={{ xs: '12px', sm: '16px' }}
        sx={{
          padding: '16px 0',
          borderTop: '1px solid rgba(35, 92, 93, 0.15)',
          borderBottom: '1px solid rgba(35, 92, 93, 0.15)',
          alignItems: 'center',
        }}
      >
        <Grid size={{ xs: 12, sm: 6, md: 3 }} sx={metaItemSx}>
          <Typography component="span" sx={metaLabelSx}>
            Invoice Date
          </Typography>
          <Typography component="span" sx={metaValueSx}>
            {invoice.invoiceDate}
          </Typography>
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }} sx={metaItemSx}>
          <Typography component="span" sx={metaLabelSx}>
            Order Date
          </Typography>
          <Typography component="span" sx={metaValueSx}>
            {invoice.orderDate}
          </Typography>
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 4 }} sx={metaItemSx}>
          <Typography component="span" sx={metaLabelSx}>
            Due Date
          </Typography>
          <Stack
            component="span"
            direction="row"
            spacing="6px"
            useFlexGap
            sx={{
              ...metaValueSx,
              display: 'inline-flex',
              alignItems: 'center',
              flexWrap: 'wrap',
            }}
          >
            <Typography
              component="span"
              sx={{
                fontSize: 'inherit',
                fontWeight: 'inherit',
                color: 'inherit',
                lineHeight: 'inherit',
              }}
            >
              {invoice.dueDate}
            </Typography>
            {!isPaid && (
              <Typography
                component="span"
                sx={{
                  color: colors.badgeDangerText,
                  fontSize: '0.75rem',
                  fontWeight: 500,
                }}
              >
                • {invoice.dueNote}
              </Typography>
            )}
          </Stack>
        </Grid>

        <Grid
          size={{ xs: 12, sm: 6, md: 2 }}
          sx={(theme) => ({
            ...metaItemSx,
            textAlign: 'right',
            alignItems: 'flex-end',
            [theme.breakpoints.down('md')]: {
              textAlign: 'left',
              alignItems: 'flex-start',
            },
          })}
        >
          <Typography component="span" sx={metaLabelSx}>
            Order ID
          </Typography>
          <Typography component="span" sx={metaValueSx}>
            {invoice.orderId}
          </Typography>
        </Grid>
      </Grid>

      {/* ── Invoice Line Items Table ── */}
      <TableContainer
        sx={(theme) => ({
          flex: 1,
          width: '100%',
          maxWidth: '100%',
          overflowX: 'auto',
          [theme.breakpoints.down('lg')]: {
            flex: 'none',
          },
        })}
      >
        <Table
          sx={{
            width: '100%',
            minWidth: '620px',
            borderCollapse: 'separate',
            borderSpacing: 0,
            '& thead th': {
              height: '44px',
              padding: '12px 10px',
              color: `${colors.grey} !important`,
              fontSize: '0.78125rem',
              fontWeight: 500,
              borderBottom: '1px dashed rgba(35, 92, 93, 0.15) !important',
              whiteSpace: 'nowrap',
              '&:first-of-type': {
                paddingLeft: '0 !important',
                width: '36px',
              },
              '&:last-of-type': {
                paddingRight: '0 !important',
                textAlign: 'right',
              },
            },
            '& tbody tr:not(:last-of-type)': {
              transition: 'background-color 0.15s ease',
              '&:hover': {
                backgroundColor: '#f8fafc',
              },
              '& td': {
                height: '39px',
                padding: '10px 10px',
                fontSize: '0.84375rem',
                borderBottom: '1px solid rgba(35, 92, 93, 0.15) !important',
                color: colors.grey,
                whiteSpace: 'nowrap',
                '&:first-of-type': {
                  paddingLeft: '0 !important',
                },
                '&:last-of-type': {
                  paddingRight: '0 !important',
                  textAlign: 'right',
                },
              },
            },
            '& tbody tr:last-of-type td': {
              borderBottom: 'none !important',
              paddingTop: '14px',
              paddingBottom: '6px',
              paddingLeft: '10px',
              paddingRight: '10px',
            },
          }}
        >
          <TableHead>
            <TableRow>
              <TableCell>#</TableCell>
              <TableCell>Item Name</TableCell>
              <TableCell>Quantity</TableCell>
              <TableCell>Per Item Price</TableCell>
              <TableCell>VAT Rate</TableCell>
              <TableCell>Total Price</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {items.map((item, idx) => (
              <TableRow key={item.id}>
                <TableCell sx={{ color: `${colors.grey} !important` }}>{idx + 1}</TableCell>
                <TableCell sx={{ color: `${colors.main} !important`, fontWeight: 400 }}>{item.name}</TableCell>
                <TableCell sx={{ color: `${colors.dark} !important`, fontWeight: 500 }}>{item.quantity}</TableCell>
                <TableCell sx={mutedColSx}>{item.price}</TableCell>
                <TableCell sx={mutedColSx}>{item.vatRate}</TableCell>
                <TableCell sx={{ color: `${colors.dark} !important`, fontWeight: 600, textAlign: 'right' }}>
                  {item.total}
                </TableCell>
              </TableRow>
            ))}

            <TableRow>
              <TableCell colSpan={4} />
              <TableCell
                sx={{
                  color: `${colors.grey} !important`,
                  fontSize: '0.84375rem',
                  fontWeight: 500,
                }}
              >
                Grand Total
              </TableCell>
              <TableCell
                sx={{
                  color: `${colors.dark} !important`,
                  fontSize: '0.9375rem',
                  fontWeight: 700,
                  textAlign: 'right',
                  paddingRight: '0 !important',
                }}
              >
                {grandTotal}
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>

      {/* ── Bottom Action Buttons ── */}
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing="14px"
        useFlexGap
        sx={(theme) => ({
          alignItems: { xs: 'stretch', sm: 'center' },
          justifyContent: 'flex-end',
          flexWrap: 'wrap',
          marginTop: 'auto',
          [theme.breakpoints.down('sm')]: {
            '& button': {
              width: '100%',
            },
          },
          '@media print': {
            display: 'none',
          },
        })}
      >
        <Button
          variant="solidPillPrimary"
          onClick={handlePrintInvoice}
          startIcon={<PrintIcon width={16} height={16} />}
        >
          Print Invoice
        </Button>

        <Button
          variant={isPaid ? 'softPillSuccess' : 'softPillPrimary'}
          onClick={togglePaidStatus}
          disabled={isPaid || isMarkingPaid}
          startIcon={<CheckCircleIcon width={16} height={16} />}
        >
          {isMarkingPaid ? 'Updating...' : isPaid ? 'Paid' : 'Mark as Paid'}
        </Button>
      </Stack>
    </Stack>
  );
}

