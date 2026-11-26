import { Stack, Button } from '@mui/material';
import { useCustomerListContext } from '../../context/CustomerListContext';
import PlusIcon from '../../assets/image/svgs/plus.svg?react';
import { SearchInput } from '../common-components';

export default function CustomerListActionBar() {
  const { searchQuery, setSearchQuery, setIsAddModalOpen } = useCustomerListContext();

  return (
    <Stack direction={{ xs: 'column', lg: 'row' }} className="orders-control-bar">
      {/* ── Search Bar: Pill shaped ~320px x 48px ── */}
      <SearchInput
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="Start typing to search"
      />

      {/* ── Add Customer Button ── */}
      <Button
        variant="addCustomer"
        startIcon={<PlusIcon width={13} height={13} style={{ color: '#ffffff', flexShrink: 0 }} />}
        onClick={() => setIsAddModalOpen(true)}
      >
        Add Customer
      </Button>
    </Stack>
  );
}
