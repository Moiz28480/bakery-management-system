import { useCustomerListContext } from '../../context/CustomerListContext';
import { AppPagination } from '../common-components';

export default function CustomerListPagination() {
  const { currentPage, setCurrentPage, totalPages } = useCustomerListContext();

  return (
    <AppPagination
      currentPage={currentPage}
      totalPages={totalPages}
      onPageChange={setCurrentPage}
      showEllipsis={true}
    />
  );
}
