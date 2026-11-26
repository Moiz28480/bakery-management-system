import { Paper, Box, Typography, CircularProgress } from '@mui/material';
import { InvoiceDetailProvider, useInvoiceDetailContext } from '../../context/InvoiceDetailContext';
import InvoiceDetailMainCard from '../../components/invoice-detail-components/InvoiceDetailMainCard';
import InvoiceDetailSummaryCard from '../../components/invoice-detail-components/InvoiceDetailSummaryCard';

function InvoiceDetailContent() {
  const { isLoading, isError, detailError } = useInvoiceDetailContext();

  return (
    <>
      {isLoading ? (
        <Box sx={{ width: '100%', py: 8, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <CircularProgress size={40} sx={{ color: '#DB5942', mb: 2 }} />
          <Typography variant="body1" sx={{ color: '#596279' }}>
            Loading invoice details...
          </Typography>
        </Box>
      ) : isError ? (
        <Box sx={{ width: '100%', py: 8, textAlign: 'center', color: '#dc2626' }}>
          <Typography variant="h6" sx={{ mb: 1 }}>
            Failed to Load Invoice
          </Typography>
          <Typography variant="body2" sx={{ color: '#596279' }}>
            {detailError || 'Unable to load invoice details. Please try again.'}
          </Typography>
        </Box>
      ) : (
        <Paper variant="invoiceDetailOuterCard">
          <InvoiceDetailMainCard />
          <InvoiceDetailSummaryCard />
        </Paper>
      )}
    </>
  );
}

export default function InvoiceDetail() {
  return (
    <InvoiceDetailProvider>
      <InvoiceDetailContent />
    </InvoiceDetailProvider>
  );
}
