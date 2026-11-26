import { useOrderListContext } from '../../context/OrderListContext';
import { AppPagination } from '../common-components';

export default function OrderListPagination() {
  const { currentPage, setCurrentPage, totalPages } = useOrderListContext();

  return (
    <AppPagination
      currentPage={currentPage}
      totalPages={totalPages}
      onPageChange={setCurrentPage}
      showEllipsis={true}
    />
  );
}
