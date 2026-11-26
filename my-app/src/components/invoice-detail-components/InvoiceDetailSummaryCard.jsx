import { Paper, Stack, Typography } from '@mui/material';
import { useInvoiceDetailContext } from '../../context/InvoiceDetailContext';
import { colors } from '../../context/theme';

const summarySectionSx = {
  paddingBottom: '20px',
  borderBottom: '1px solid rgba(35, 92, 93, 0.15)',
};

const summaryLabelSx = {
  fontSize: '0.8125rem',
  color: colors.grey,
  fontWeight: 400,
  lineHeight: 1.35,
};

const summaryFieldValueSx = {
  fontSize: '0.84375rem',
  color: colors.dark,
  fontWeight: 500,
  lineHeight: 1.45,
};

export default function InvoiceDetailSummaryCard() {
  const { invoice, grandTotal } = useInvoiceDetailContext();
  const customer = invoice?.customer || {};
  const bankTransfer = invoice?.bankTransfer || {};

  const customerRows = [
    { label: 'Email:', value: customer.email || '—' },
    { label: 'Phone No.', value: customer.phone || '—' },
    { label: 'VAT No.', value: customer.vat || '—' },
    { label: 'Peppol Address', value: customer.peppol || '—' },
  ];

  const bankFields = [
    { label: 'Account Name', value: bankTransfer.accountName || '—' },
    { label: 'Account Number', value: bankTransfer.accountNumber || '—' },
    { label: 'Code', value: bankTransfer.code || '—' },
  ];

  return (
    <Paper variant="invoiceDetailSummaryCard">
      {/* ── Section 1: Total Amount ── */}
      <Stack spacing="15px" useFlexGap sx={summarySectionSx}>
        <Typography sx={summaryLabelSx}>Total Amount</Typography>
        <Stack>
          <Typography
            sx={{
              fontSize: '1.125rem',
              fontWeight: 700,
              color: colors.dark,
              lineHeight: 1.2,
            }}
          >
            {grandTotal}
          </Typography>
          <Typography
            sx={{
              fontSize: '0.75rem',
              color: colors.grey,
              fontWeight: 400,
            }}
          >
            {invoice.taxesNote}
          </Typography>
        </Stack>
      </Stack>

      {/* ── Section 2: Invoice To ── */}
      <Stack spacing="15px" useFlexGap sx={summarySectionSx}>
        <Typography sx={summaryLabelSx}>Invoice to</Typography>
        <Typography
          sx={{
            fontSize: '1rem',
            fontWeight: 700,
            color: colors.dark,
            lineHeight: 1.3,
          }}
        >
          {customer.name}
        </Typography>

        {customerRows.map((row) => (
          <Stack
            key={row.label}
            direction="row"
            spacing="12px"
            useFlexGap
            sx={{ alignItems: 'center', justifyContent: 'space-between' }}
          >
            <Typography
              component="span"
              sx={{
                fontSize: '0.8125rem',
                color: colors.grey,
                fontWeight: 400,
                flexShrink: 0,
              }}
            >
              {row.label}
            </Typography>
            <Typography
              component="span"
              sx={{
                fontSize: '0.84375rem',
                color: colors.dark,
                fontWeight: 500,
                textAlign: 'right',
                wordBreak: 'break-word',
              }}
            >
              {row.value}
            </Typography>
          </Stack>
        ))}

        <Stack spacing="4px" useFlexGap>
          <Typography component="span" sx={summaryLabelSx}>
            Billing Address
          </Typography>
          <Typography sx={summaryFieldValueSx}>
            {customer.billingAddress}
          </Typography>
        </Stack>
      </Stack>

      {/* ── Section 3: Bank Transfer ── */}
      <Stack spacing="15px" useFlexGap sx={{ paddingBottom: 0, borderBottom: 'none' }}>
        <Typography sx={summaryLabelSx}>Bank Transfer</Typography>

        {bankFields.map((field) => (
          <Stack key={field.label} spacing="4px" useFlexGap>
            <Typography component="span" sx={summaryLabelSx}>
              {field.label}
            </Typography>
            <Typography sx={summaryFieldValueSx}>
              {field.value}
            </Typography>
          </Stack>
        ))}
      </Stack>
    </Paper>
  );
}

