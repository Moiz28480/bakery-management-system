import { createContext, useContext, useMemo } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { useInvoiceDetail, useInvoices, useMarkInvoicePaid } from '../services/invoices/useInvoiceQueries';
import { formatErrorMessage } from '../services/client/apiService';
import { showToast } from '../components/common-components';

const InvoiceDetailContext = createContext(null);

/**
 * Format ISO date string (e.g. "2026-09-04T00:00:00") into "DD-MM-YYYY".
 *
 * @param {string} dateString - Date string from API
 * @returns {string} Formatted date
 */
function formatDate(dateString) {
  if (!dateString) return 'N/A';
  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return String(dateString).split('T')[0];
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  } catch {
    return String(dateString);
  }
}

export function InvoiceDetailProvider({ children }) {
  // Read invoice ID from route params (:id) or URL query parameters (?id=)
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const queryParamId = searchParams.get('id');

  // If no ID is provided in the URL, fetch the first available invoice as a fallback
  const { data: listData } = useInvoices(
    { Page: 1, PageSize: 1 },
    { enabled: !id && !queryParamId }
  );

  const fallbackId = listData?.items?.[0]?.invoiceId;
  const activeInvoiceId = id || queryParamId || fallbackId;

  // Fetch complete details for the active invoice
  const {
    data: invoiceData,
    isLoading,
    isError,
    error,
    refetch,
  } = useInvoiceDetail(activeInvoiceId, {
    enabled: Boolean(activeInvoiceId),
  });

  // Mutation to mark invoice as paid
  const markPaidMutation = useMarkInvoicePaid();

  // Transform raw invoice details into formatted presentation object
  const invoice = useMemo(() => {
    if (!invoiceData) {
      return {
        invoiceId: activeInvoiceId || '',
        invoiceNumber: activeInvoiceId ? `#INV-${activeInvoiceId}` : '',
        status: 'UNPAID',
        customerName: 'Loading...',
        greetingSubtitle: 'Here are your order details. Thank you for your purchase',
        invoiceDate: '—',
        orderDate: '—',
        dueDate: '—',
        dueNote: '',
        orderId: '—',
        taxesNote: 'Taxes included',
        customer: {
          name: '—',
          email: '—',
          phone: '—',
          vat: '—',
          peppol: '—',
          billingAddress: '—',
        },
        bankTransfer: {
          accountName: 'Bakery Management System',
          accountNumber: 'BE45 3900 0497 3241',
          code: 'BARC0032BL',
        },
      };
    }

    const dueDays = Number(invoiceData.dueInDays ?? 0);
    let dueNote = 'Due in 7 days';
    if (dueDays > 0) {
      dueNote = `Due in ${dueDays} day${dueDays > 1 ? 's' : ''}`;
    } else if (dueDays === 0) {
      dueNote = 'Due today';
    } else {
      dueNote = `Overdue by ${Math.abs(dueDays)} day${Math.abs(dueDays) > 1 ? 's' : ''}`;
    }

    const orderIdStr = invoiceData.orderIds
      ? (String(invoiceData.orderIds).startsWith('#') ? invoiceData.orderIds : `#${invoiceData.orderIds}`)
      : 'N/A';

    return {
      invoiceId: invoiceData.invoiceId,
      invoiceNumber: invoiceData.invoiceNumber || `#INV-${invoiceData.invoiceId}`,
      status: (invoiceData.status || 'UNPAID').toUpperCase(),
      customerName: invoiceData.customerName || 'N/A',
      greetingSubtitle: 'Here are your order details. Thank you for your purchase',
      invoiceDate: formatDate(invoiceData.invoiceDate),
      orderDate: formatDate(invoiceData.orderDate),
      dueDate: formatDate(invoiceData.dueDate),
      dueNote,
      orderId: orderIdStr,
      taxesNote: 'Taxes included',
      customer: {
        name: invoiceData.customerName || 'N/A',
        email: invoiceData.customerEmail || 'N/A',
        phone: invoiceData.customerPhone || 'N/A',
        vat: invoiceData.vatNumber || 'N/A',
        peppol: invoiceData.peppolAddress || 'N/A',
        billingAddress: invoiceData.billingAddress || 'N/A',
      },
      bankTransfer: {
        accountName: 'Bakery Management System',
        accountNumber: 'BE45 3900 0497 3241',
        code: 'BARC0032BL',
      },
    };
  }, [invoiceData, activeInvoiceId]);

  // Transform line items
  const items = useMemo(() => {
    if (!invoiceData?.items || !Array.isArray(invoiceData.items)) {
      return [];
    }

    return invoiceData.items.map((item, idx) => {
      const quantity = Number(item.quantity ?? 1);
      const unitPrice = Number(item.perItemPrice ?? item.price ?? 0);
      const total = Number(item.totalPrice ?? item.total ?? (quantity * unitPrice));
      const vatRateStr = item.vatRate !== undefined ? `${item.vatRate}%` : '5%';

      return {
        id: item.itemId || item.id || idx + 1,
        name: item.itemName || item.name || 'Bakery Item',
        quantity,
        price: `$${unitPrice.toFixed(2)}`,
        vatRate: vatRateStr,
        total: `$${total.toFixed(2)}`,
        numericTotal: total,
      };
    });
  }, [invoiceData]);

  // Grand Total calculation
  const grandTotal = useMemo(() => {
    if (invoiceData?.grandTotal !== undefined || invoiceData?.totalAmount !== undefined) {
      const val = Number(invoiceData.grandTotal ?? invoiceData.totalAmount ?? 0);
      return `$${val.toFixed(2)}`;
    }

    const sum = items.reduce((acc, item) => acc + (item.numericTotal || 0), 0);
    return `$${sum.toFixed(2)}`;
  }, [invoiceData, items]);

  // Action to mark invoice as paid
  const togglePaidStatus = () => {
    if (!activeInvoiceId) return;
    if (invoice.status === 'PAID') return; // Already paid

    markPaidMutation.mutate(activeInvoiceId, {
      onSuccess: () => {
        showToast('success', 'Invoice marked as paid successfully');
      },
      onError: (err) => {
        showToast('error', formatErrorMessage(err, 'Failed to mark invoice as paid'));
      },
    });
  };

  // Browser print action
  const handlePrintInvoice = () => {
    if (typeof window !== 'undefined' && typeof window.print === 'function') {
      window.print();
    }
  };

  const value = {
    invoice,
    items,
    grandTotal,
    isLoading: isLoading || (!activeInvoiceId && !listData),
    isError,
    detailError: error ? formatErrorMessage(error, 'Failed to load invoice details') : '',
    isMarkingPaid: markPaidMutation.isPending,
    togglePaidStatus,
    handlePrintInvoice,
    refetch,
  };

  return (
    <InvoiceDetailContext.Provider value={value}>
      {children}
    </InvoiceDetailContext.Provider>
  );
}

export function useInvoiceDetailContext() {
  const context = useContext(InvoiceDetailContext);
  if (!context) {
    throw new Error('useInvoiceDetailContext must be used within an InvoiceDetailProvider');
  }
  return context;
}
