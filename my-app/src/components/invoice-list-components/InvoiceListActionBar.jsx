import { Stack, Button } from '@mui/material';
import { useInvoiceListContext } from '../../context/InvoiceListContext';
import { colors } from '../../context/theme';
import { SearchInput, DateFilterInput, StatusFilterSelect } from '../common-components';

const INVOICE_STATUS_OPTIONS = ['PAID', 'UNPAID'];

const getTabBtnSx = (isActive) => ({
  height: '42px',
  padding: '0 20px',
  borderRadius: '50px',
  fontSize: '0.875rem',
  fontWeight: 500,
  color: isActive ? '#ffffff' : '#071437',
  backgroundColor: isActive ? `${colors.main} !important` : '#FFFFFF',
  border: 'transparent 2px solid',
  textTransform: 'none',
  cursor: 'pointer',
  transition: 'all 0.2s ease',
  boxShadow: isActive ? '0 4px 12px rgba(224, 83, 60, 0.25)' : 'none',
  '&:hover': isActive
    ? {
        backgroundColor: `${colors.main} !important`,
        color: '#ffffff !important',
        boxShadow: '0 4px 12px rgba(224, 83, 60, 0.25)',
      }
    : {
        backgroundColor: '#FFF8F3',
        borderColor: '#FFE0D4',
        color: '#071437',
      },
});

export default function InvoiceListActionBar() {
  const {
    activeTab,
    setActiveTab,
    searchQuery,
    setSearchQuery,
    dateFilter,
    setDateFilter,
    statusFilter,
    setStatusFilter,
  } = useInvoiceListContext();

  const isOrderActive = activeTab === 'order-based' || activeTab === 'order';

  return (
    <Stack direction={{ xs: 'column', lg: 'row' }} className="orders-control-bar">
      {/* ── Left Side Tabs: Order-Based Invoices & Batch Invoices ── */}
      <Stack
        direction="row"
        className="control-bar-tabs"
        sx={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px',
          backgroundColor: '#FFF8F3',
          padding: '5px',
          borderRadius: '100px',
          width: 'fit-content',
        }}
      >
        <Button
          type="button"
          onClick={() => setActiveTab('order-based')}
          sx={getTabBtnSx(isOrderActive)}
        >
          Order-Based Invoices
        </Button>
        <Button
          type="button"
          onClick={() => setActiveTab('batch')}
          sx={getTabBtnSx(!isOrderActive && activeTab === 'batch')}
        >
          Batch Invoices
        </Button>
      </Stack>

      {/* ── Right Side Search & Filters ── */}
      <Stack
        direction="row"
        spacing="8px"
        useFlexGap
        sx={{
          alignItems: 'center',
          flexWrap: 'wrap',
          ml: { xs: 0, lg: 'auto' },
          width: { xs: '100%', lg: 'auto' },
        }}
      >
        {/* Search Bar */}
        <SearchInput
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Start typing to search"
          wrapperSx={{ width: { xs: '100%', md: '280px', lg: '300px' } }}
        />

        {/* Date Filter: Select invoice date */}
        <DateFilterInput
          value={dateFilter}
          onChange={(e) => setDateFilter(e.target.value)}
          onClear={() => setDateFilter('')}
          placeholder="Select invoice date"
          wrapperSx={{ minWidth: '185px' }}
        />

        {/* Status Filter: Select Status */}
        <StatusFilterSelect
          value={statusFilter}
          onChange={setStatusFilter}
          onClear={() => setStatusFilter('')}
          options={INVOICE_STATUS_OPTIONS}
          placeholder="Select Status"
          minWidth="150px"
        />
      </Stack>
    </Stack>
  );
}
