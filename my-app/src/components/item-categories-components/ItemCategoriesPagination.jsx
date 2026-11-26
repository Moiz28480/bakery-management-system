import { Box } from '@mui/material';
import { useItemCategoriesContext } from '../../context/ItemCategoriesContext';
import { AppPagination } from '../common-components';

export default function ItemCategoriesPagination() {
  const { currentPage, setCurrentPage, totalPages } = useItemCategoriesContext();

  return (
    <Box sx={{ width: '100%', mt: 'auto', flexShrink: 0 }}>
      <AppPagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
        showEllipsis={true}
      />
    </Box>
  );
}
