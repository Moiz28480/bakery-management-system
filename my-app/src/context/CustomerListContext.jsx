/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useMemo } from 'react';
import {
  useCustomers,
  useCreateCustomer,
  useDeleteCustomer,
} from '../services/customers/useCustomerQueries';
import { formatErrorMessage } from '../services/client/apiService';
import { showToast } from '../components/common-components';

// ─── Create the Customer List Context ────────────────────────────────────────
const CustomerListContext = createContext(null);

/**
 * CustomerListProvider
 *
 * Connects the Customer List page and its modals directly to the backend API.
 * Uses TanStack Query hooks for automatic data fetching, caching, and cache invalidation.
 */
export function CustomerListProvider({ children }) {
  // Page number and search query state for backend pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const pageSize = 10;

  // Add Customer Modal states
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [modalErrorMessage, setModalErrorMessage] = useState('');

  // Delete Customer Confirmation Modal states
  const [deleteCustomerModalOpen, setDeleteCustomerModalOpen] = useState(false);
  const [customerToDelete, setCustomerToDelete] = useState(null);
  const [deleteErrorMessage, setDeleteErrorMessage] = useState('');

  // ── Fetch Customers from the API ──
  const {
    data: customersResponse,
    isLoading,
    isFetching,
    isError,
    error: queryError,
    refetch,
  } = useCustomers({
    Page: currentPage,
    PageSize: pageSize,
    Search: searchQuery,
  });

  // Extract pagination values safely from API response
  const rawCustomers = useMemo(() => customersResponse?.items || [], [customersResponse?.items]);
  const totalCount = customersResponse?.totalCount || 0;
  const totalPages = Math.max(1, customersResponse?.totalPages || (totalCount > 0 ? Math.ceil(totalCount / pageSize) : 1));

  // ── Mutation Hooks ──
  const createCustomerMutation = useCreateCustomer();
  const deleteCustomerMutation = useDeleteCustomer();

  // Reset page to 1 whenever the search text changes
  const handleSearchChange = (newQuery) => {
    setSearchQuery(newQuery);
    setCurrentPage(1);
  };

  // ── Modal Actions: Add Customer ──
  const openAddCustomerModal = () => {
    setModalErrorMessage('');
    setIsAddModalOpen(true);
  };

  const closeAddCustomerModal = () => {
    setIsAddModalOpen(false);
    setModalErrorMessage('');
  };

  // ── Modal Actions: Delete Customer ──
  const openDeleteCustomerModal = (customer) => {
    setCustomerToDelete(customer);
    setDeleteErrorMessage('');
    setDeleteCustomerModalOpen(true);
  };

  const closeDeleteCustomerModal = () => {
    setDeleteCustomerModalOpen(false);
    setCustomerToDelete(null);
    setDeleteErrorMessage('');
  };

  // ── Handle Save Customer (Create) ──
  const handleSaveCustomer = (formData, callbacks = {}) => {
    setModalErrorMessage('');

    createCustomerMutation.mutate(formData, {
      onSuccess: (data) => {
        showToast('success', 'Customer created successfully');
        closeAddCustomerModal();
        callbacks.onSuccess?.(data);
      },
      onError: (error) => {
        let message = formatErrorMessage(error, 'Failed to create customer.');
        if (
          message.includes('DbUpdateException') ||
          error?.response?.data?.title === 'DbUpdateException' ||
          message.includes('record with this information')
        ) {
          message = 'A customer with this email address already exists in the database. Please use a different email address.';
        }
        setModalErrorMessage(message);
        showToast('error', message);
        callbacks.onError?.(error);
      },
    });
  };

  // ── Handle Confirm Delete Customer ──
  const confirmDeleteCustomer = () => {
    if (!customerToDelete) return;

    const customerId = customerToDelete.customerId || customerToDelete.id;
    deleteCustomerMutation.mutate(customerId, {
      onSuccess: () => {
        showToast('success', 'Customer deleted successfully');
        closeDeleteCustomerModal();
      },
      onError: (error) => {
        const message = formatErrorMessage(error, 'Failed to delete customer.');
        setDeleteErrorMessage(message);
        showToast('error', message);
      },
    });
  };

  // Map and normalize customer list items for the UI
  const filteredCustomers = useMemo(() => {
    return rawCustomers.map((c) => ({
      ...c,
      id: c.customerId || c.id,
      name: c.name || '-',
      email: c.email || '-',
      phone: c.phone || '-',
      vatNumber: c.vatNumber || '-',
      peppolAddress: c.peppolAddress || '-',
      createdAt: c.createdAt ? new Date(c.createdAt).toLocaleDateString() : '-',
    }));
  }, [rawCustomers]);

  const value = {
    // Data & Loading states
    customers: filteredCustomers,
    filteredCustomers,
    totalCount,
    totalPages,
    currentPage,
    setCurrentPage,
    pageSize,
    isLoading,
    isFetching,
    isError,
    queryError: queryError ? formatErrorMessage(queryError) : null,
    refetch,

    // Search state
    searchQuery,
    setSearchQuery: handleSearchChange,

    // Add Modal
    isAddModalOpen,
    setIsAddModalOpen,
    modalErrorMessage,
    setModalErrorMessage,
    openAddCustomerModal,
    closeAddCustomerModal,
    handleSaveCustomer,
    isSavingCustomer: createCustomerMutation.isPending,

    // Backward-compatible alias for existing AddCustomerModal
    handleAddCustomer: (formData) => handleSaveCustomer(formData),

    // Delete Modal
    deleteCustomerModalOpen,
    customerToDelete,
    deleteErrorMessage,
    openDeleteCustomerModal,
    closeDeleteCustomerModal,
    confirmDeleteCustomer,
    isDeletingCustomer: deleteCustomerMutation.isPending,
  };

  return (
    <CustomerListContext.Provider value={value}>
      {children}
    </CustomerListContext.Provider>
  );
}

// ─── Custom Hook to consume CustomerListContext ──────────────────────────────
export function useCustomerListContext() {
  const context = useContext(CustomerListContext);
  if (!context) {
    throw new Error('useCustomerListContext must be used within a CustomerListProvider');
  }
  return context;
}

export default CustomerListContext;
