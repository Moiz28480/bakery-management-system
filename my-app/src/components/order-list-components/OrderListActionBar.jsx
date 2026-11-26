import { Stack, Button } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { useOrderListContext } from '../../context/OrderListContext';
import PlusIcon from '../../assets/image/svgs/plus.svg?react';
import { SearchInput, DateFilterInput, StatusFilterSelect } from '../common-components';

const ORDER_STATUS_OPTIONS = ['IN PROGRESS', 'COMPLETED', 'PENDING'];

export default function OrderListActionBar() {
  const {
    searchQuery,
    setSearchQuery,
    deadlineFilter,
    setDeadlineFilter,
    statusFilter,
    setStatusFilter,
  } = useOrderListContext();

  return (
    <Stack direction={{ xs: 'column', lg: 'row' }} className="orders-control-bar">
      {/* ── Search Bar: Exact 368px x 48px ── */}
      <SearchInput
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="Start typing to search"
      />

      {/* ── Right Side Filters & Create Button ── */}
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
        {/* Select Deadline Field */}
        <DateFilterInput
          value={deadlineFilter}
          onChange={(e) => setDeadlineFilter(e.target.value)}
          onClear={() => setDeadlineFilter('')}
          placeholder="Select Deadline"
        />

        {/* Select Order Status Field */}
        <StatusFilterSelect
          value={statusFilter}
          onChange={setStatusFilter}
          onClear={() => setStatusFilter('')}
          options={ORDER_STATUS_OPTIONS}
          placeholder="Select Order Status"
          minWidth="205px"
        />

        {/* Create New Order Button: 199px x 42px */}
        <Button
          variant="createOrder"
          component={RouterLink}
          to="/create-order"
          startIcon={<PlusIcon width={14} height={14} style={{ color: '#ffffff', flexShrink: 0 }} />}
          sx={{ width: { xs: '100%', sm: 'auto' } }}
        >
          Create New Order
        </Button>
      </Stack>
    </Stack>
  );
}
