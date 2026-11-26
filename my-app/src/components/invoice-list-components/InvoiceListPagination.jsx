import { useInvoiceListContext } from '../../context/InvoiceListContext';
import { AppPagination } from '../common-components';

export default function InvoiceListPagination() {
  const { currentPage, setCurrentPage, totalPages } = useInvoiceListContext();

  return (
    <AppPagination
      currentPage={currentPage}
      totalPages={totalPages}
      onPageChange={setCurrentPage}
      showEllipsis={true}
    />
  );
}
