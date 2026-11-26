/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useMemo, useEffect } from 'react';
import { useInvoices } from '../services/invoices/useInvoiceQueries';
import { formatErrorMessage } from '../services/client/apiService';

const InvoiceListContext = createContext(null);

/**
 * Format ISO date string (e.g. "2026-09-04T00:00:00") into "DD-MM-YYYY".
 *
 * @param {string} dateString - ISO date string from API
 * @returns {string} Formatted date string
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

export function InvoiceListProvider({ children }) {
  const [activeTab, setActiveTab] = useState('order-based'); // 'order-based' | 'batch'
  const [searchQuery, setSearchQuery] = useState('');
  const [dateFilter, setDateFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  // View Invoice modal state
  const [viewInvoice, setViewInvoice] = useState(null);

  // Reset pagination to page 1 when any filter changes
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCurrentPage(1);
  }, [searchQuery, dateFilter, statusFilter, activeTab]);

  // Determine API status parameter
  const apiStatus = useMemo(() => {
    if (!statusFilter || !statusFilter.trim()) return undefined;
    const s = statusFilter.trim().toUpperCase();
    if (s === 'PAID') return 'Paid';
    if (s === 'UNPAID') return 'Unpaid';
    return undefined;
  }, [statusFilter]);

  // Fetch live invoices from backend API
  const {
    data: invoicesData,
    isLoading,
    isError,
    error,
    refetch,
  } = useInvoices({
    Page: currentPage,
    PageSize: pageSize,
    Search: searchQuery.trim() || undefined,
    Status: apiStatus,
  });

  const totalCount = invoicesData?.totalCount || 0;
  const totalPages = Math.max(1, invoicesData?.totalPages || (totalCount > 0 ? Math.ceil(totalCount / pageSize) : 1));

  // Transform raw backend invoice DTOs into standard presentation objects
  const rawInvoices = useMemo(() => {
    if (!invoicesData?.items || !Array.isArray(invoicesData.items)) {
      return [];
    }

    return invoicesData.items.map((item) => {
      const orderIdStr = item.orderIds
        ? (String(item.orderIds).startsWith('#') ? item.orderIds : `#${item.orderIds}`)
        : 'N/A';

      const amountNum = Number(item.totalAmount ?? 0);
      const totalAmountStr = `$${amountNum.toFixed(2)}`;

      return {
        id: String(item.invoiceId),
        invoiceId: item.invoiceId,
        invoiceNumber: item.invoiceNumber || `INV-${item.invoiceId}`,
        customerName: item.customerName || 'N/A',
        orderId: orderIdStr,
        orderIds: item.orderIds,
        invoiceDate: formatDate(item.invoiceDate),
        rawDate: item.invoiceDate,
        totalAmount: totalAmountStr,
        rawAmount: amountNum,
        status: (item.status || 'UNPAID').toUpperCase(),
      };
    });
  }, [invoicesData]);

  // Apply client-side secondary date filter if selected
  const filteredInvoices = useMemo(() => {
    if (!dateFilter.trim()) {
      return rawInvoices;
    }

    const filterVal = dateFilter.trim().toLowerCase();
    return rawInvoices.filter((inv) => {
      return inv.invoiceDate.toLowerCase().includes(filterVal) ||
        (inv.rawDate && inv.rawDate.toLowerCase().includes(filterVal));
    });
  }, [rawInvoices, dateFilter]);

  const value = {
    invoices: rawInvoices,
    filteredInvoices,
    activeTab,
    setActiveTab,
    searchQuery,
    setSearchQuery,
    dateFilter,
    setDateFilter,
    statusFilter,
    setStatusFilter,
    currentPage,
    setCurrentPage,
    totalPages,
    totalCount,
    pageSize,
    isLoading,
    isError,
    error,
    queryError: error ? formatErrorMessage(error, 'Failed to load invoices') : '',
    refetch,
    viewInvoice,
    setViewInvoice,
  };

  return (
    <InvoiceListContext.Provider value={value}>
      {children}
    </InvoiceListContext.Provider>
  );
}

export function useInvoiceListContext() {
  const context = useContext(InvoiceListContext);
  if (!context) {
    throw new Error('useInvoiceListContext must be used within an InvoiceListProvider');
  }
  return context;
}
