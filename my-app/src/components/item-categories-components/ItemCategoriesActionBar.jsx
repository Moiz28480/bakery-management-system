import { Stack, Button } from '@mui/material';
import { useItemCategoriesContext } from '../../context/ItemCategoriesContext';
import PlusIcon from '../../assets/image/svgs/plus.svg?react';
import { SearchInput } from '../common-components';

export default function ItemCategoriesActionBar() {
  const { searchQuery, setSearchQuery, openAddModal } = useItemCategoriesContext();

  return (
    <Stack
      direction={{ xs: 'column', sm: 'row' }}
      spacing={{ xs: '12px', sm: '16px' }}
      useFlexGap
      sx={{
        alignItems: { xs: 'stretch', sm: 'center' },
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        flexShrink: 0,
      }}
    >
      {/* ── Search Bar: Pill shaped ~320px x 48px ── */}
      <SearchInput
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="Start typing to search"
      />

      {/* ── Add new Category Button ── */}
      <Button
        variant="addCategory"
        onClick={openAddModal}
        startIcon={<PlusIcon width={13} height={13} style={{ color: '#ffffff', flexShrink: 0 }} />}
      >
        Add new Category
      </Button>
    </Stack>
  );
}
