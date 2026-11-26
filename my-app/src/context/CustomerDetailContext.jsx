import { createContext, useContext, useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  useCustomerDetail,
  useDeleteCustomer,
  useAddCustomerAddress,
  useUpdateCustomerAddress,
  useDeleteCustomerAddress,
} from '../services/customers/useCustomerQueries';
import { formatErrorMessage } from '../services/client/apiService';
import { showToast } from '../components/common-components';

// ─── Date Formatter Helpers ──────────────────────────────────────────────────
// Formats to DD-MM-YYYY (e.g. 01-02-2025) matching original static designs
const formatDate = (dateStr) => {
  if (!dateStr) return '-';
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return String(dateStr);
  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const year = d.getFullYear();
  return `${day}-${month}-${year}`;
};

// Formats to DD-MM-YYYY, HH:mm (e.g. 01-02-2025, 08:30)
const formatDateTime = (dateStr) => {
  if (!dateStr) return '-';
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return String(dateStr);
  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const year = d.getFullYear();
  const hours = String(d.getHours()).padStart(2, '0');
  const minutes = String(d.getMinutes()).padStart(2, '0');
  return `${day}-${month}-${year}, ${hours}:${minutes}`;
};

// ─── Create the Customer Detail Context ──────────────────────────────────────
const CustomerDetailContext = createContext(null);

/**
 * CustomerDetailProvider
 *
 * Connects the Customer Detail page and all its sub-cards & modals to the live API.
 * Uses the customerId from the URL route (/customers/:id) to load customer data.
 */
export function CustomerDetailProvider({ children }) {
  const { id: routeCustomerId } = useParams();
  const navigate = useNavigate();

  // ── Modal 1: Delete Customer Modal State ──
  const [deleteCustomerModalOpen, setDeleteCustomerModalOpen] = useState(false);
  const [deleteCustomerError, setDeleteCustomerError] = useState('');

  // ── Modal 2: Add / Edit Address Modal State ──
  const [addressModalOpen, setAddressModalOpen] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);
  const [addressErrorMessage, setAddressErrorMessage] = useState('');

  // ── Modal 3: Remove Address Confirmation Modal State ──
  const [deleteAddressModalOpen, setDeleteAddressModalOpen] = useState(false);
  const [addressToDelete, setAddressToDelete] = useState(null);
  const [deleteAddressError, setDeleteAddressError] = useState('');

  // ── Fetch Customer Details from the API ──
  const activeCustomerId = routeCustomerId || null;
  const {
    data: detailData,
    isLoading,
    isFetching,
    isError,
    error: detailError,
    refetch: refetchCustomerDetail,
  } = useCustomerDetail(activeCustomerId);

  // ── Mutations ──
  const deleteCustomerMutation = useDeleteCustomer();
  const addAddressMutation = useAddCustomerAddress();
  const updateAddressMutation = useUpdateCustomerAddress();
  const deleteAddressMutation = useDeleteCustomerAddress();

  // Safely extract backend DTO sections
  const rawInfo = detailData?.info || {};
  const rawAddresses = detailData?.addresses || [];
  const rawOrders = detailData?.orders || [];
  const rawInvoices = detailData?.invoices || [];

  // ── Normalized Customer Profile ──
  const customer = useMemo(() => {
    return {
      customerId: rawInfo.customerId || activeCustomerId || '',
      id: rawInfo.customerId || activeCustomerId || '',
      name: rawInfo.name || 'Customer Details',
      email: rawInfo.email || '-',
      phone: rawInfo.phone || '-',
      vat: rawInfo.vatNumber || '-',
      vatNumber: rawInfo.vatNumber || '-',
      peppol: rawInfo.peppolAddress || '-',
      peppolAddress: rawInfo.peppolAddress || '-',
      notes: rawInfo.notes || 'No special notes recorded for this customer.',
    };
  }, [rawInfo, activeCustomerId]);

  // ── Normalized Delivery Addresses ──
  const addresses = useMemo(() => {
    return rawAddresses.map((addr) => ({
      ...addr,
      id: addr.addressId || addr.id,
      addressId: addr.addressId || addr.id,
      title: addr.type || addr.addressType || 'Address',
      type: addr.type || addr.addressType || 'Address',
      address: addr.fullAddress || addr.address || '',
      fullAddress: addr.fullAddress || addr.address || '',
    }));
  }, [rawAddresses]);

  // ── Normalized Orders ──
  const orders = useMemo(() => {
    return rawOrders.map((ord, idx) => ({
      ...ord,
      id: ord.orderId || ord.id || idx + 1,
      orderId: String(ord.orderId || ord.id || ''),
      orderDate: formatDate(ord.orderDate || ord.dateAdded || ord.createdAt),
      totalItems: ord.totalItems != null ? String(ord.totalItems).padStart(2, '0') : '01',
      deadline: formatDateTime(ord.deadline || ord.orderDeadline),
      orderType: ord.orderType || ord.deliveryMethod || 'Pickup',
      orderTypeIcon: (ord.orderType || '').toLowerCase().includes('deliv') ? '🚚' : '📦',
      status: typeof ord.status === 'number'
        ? (['PENDING', 'PROCESSING', 'IN PROGRESS', 'COMPLETED'][ord.status] || 'PENDING')
        : (String(ord.status || 'PENDING').toUpperCase()),
      totalPrice: typeof ord.totalPrice === 'number'
        ? `$${Number(ord.totalPrice).toFixed(2)}`
        : (ord.totalPrice ? (String(ord.totalPrice).startsWith('$') ? String(ord.totalPrice) : `$${ord.totalPrice}`) : '$0.00'),
    }));
  }, [rawOrders]);

  // ── Normalized Invoices ──
  const invoices = useMemo(() => {
    return rawInvoices.map((inv, idx) => ({
      ...inv,
      id: inv.invoiceId || inv.id || idx + 1,
      invoiceId: String(inv.invoiceCode || (inv.invoiceId ? `INV-${inv.invoiceId}` : `INV-${inv.id || idx + 1}`)),
      orderIds: inv.orderIds || (inv.orderId ? `#${inv.orderId}` : '-'),
      invoiceDate: formatDate(inv.createdAt || inv.invoiceDate || inv.date),
      totalAmount: typeof inv.totalAmount === 'number'
        ? `$${Number(inv.totalAmount).toFixed(2)}`
        : (inv.totalAmount ? (String(inv.totalAmount).startsWith('$') ? String(inv.totalAmount) : `$${inv.totalAmount}`) : '$0.00'),
      status: String(inv.status || 'UNPAID').toUpperCase(),
    }));
  }, [rawInvoices]);

  // ── Modal 1: Delete Customer Actions ──
  const openDeleteCustomerModal = () => {
    setDeleteCustomerError('');
    setDeleteCustomerModalOpen(true);
  };

  const closeDeleteCustomerModal = () => {
    setDeleteCustomerModalOpen(false);
    setDeleteCustomerError('');
  };

  const confirmDeleteCustomer = () => {
    const customerIdToDelete = customer.customerId || activeCustomerId;
    if (!customerIdToDelete) return;

    deleteCustomerMutation.mutate(customerIdToDelete, {
      onSuccess: () => {
        showToast('success', 'Customer deleted successfully');
        closeDeleteCustomerModal();
        // Redirect user back to customers list
        navigate('/customers');
      },
      onError: (error) => {
        const message = formatErrorMessage(error, 'Failed to delete customer.');
        setDeleteCustomerError(message);
        showToast('error', message);
      },
    });
  };

  // ── Modal 2: Add / Edit Address Actions ──
  const openAddAddressModal = () => {
    setEditingAddress(null);
    setAddressErrorMessage('');
    setAddressModalOpen(true);
  };

  const openEditAddressModal = (address) => {
    setEditingAddress(address);
    setAddressErrorMessage('');
    setAddressModalOpen(true);
  };

  const closeAddressModal = () => {
    setAddressModalOpen(false);
    setEditingAddress(null);
    setAddressErrorMessage('');
  };

  const handleSaveAddress = ({ title, address }) => {
    setAddressErrorMessage('');
    const targetCustomerId = customer.customerId || activeCustomerId;

    if (editingAddress) {
      // Update existing address
      const addressId = editingAddress.addressId || editingAddress.id;
      updateAddressMutation.mutate(
        {
          addressId,
          addressData: { addressType: title, fullAddress: address },
        },
        {
          onSuccess: () => {
            showToast('success', 'Address updated successfully');
            closeAddressModal();
            refetchCustomerDetail();
          },
          onError: (error) => {
            const message = formatErrorMessage(error, 'Failed to update address.');
            setAddressErrorMessage(message);
            showToast('error', message);
          },
        }
      );
    } else {
      // Add new address
      addAddressMutation.mutate(
        {
          customerId: targetCustomerId,
          addressData: { addressType: title, fullAddress: address },
        },
        {
          onSuccess: () => {
            showToast('success', 'Address added successfully');
            closeAddressModal();
            refetchCustomerDetail();
          },
          onError: (error) => {
            const message = formatErrorMessage(error, 'Failed to add address.');
            setAddressErrorMessage(message);
            showToast('error', message);
          },
        }
      );
    }
  };

  // ── Modal 3: Remove Address Actions ──
  const openDeleteAddressModal = (address) => {
    setAddressToDelete(address);
    setDeleteAddressError('');
    setDeleteAddressModalOpen(true);
  };

  const closeDeleteAddressModal = () => {
    setDeleteAddressModalOpen(false);
    setAddressToDelete(null);
    setDeleteAddressError('');
  };

  const confirmDeleteAddress = () => {
    if (!addressToDelete) return;

    const addressId = addressToDelete.addressId || addressToDelete.id;
    deleteAddressMutation.mutate(addressId, {
      onSuccess: () => {
        showToast('success', 'Address removed successfully');
        closeDeleteAddressModal();
        refetchCustomerDetail();
      },
      onError: (error) => {
        const message = formatErrorMessage(error, 'Failed to remove address.');
        setDeleteAddressError(message);
        showToast('error', message);
      },
    });
  };

  const value = {
    // Customer Profile & Details
    customer,
    addresses,
    orders,
    invoices,
    isLoading,
    isFetching,
    isError,
    detailError: detailError ? formatErrorMessage(detailError) : null,
    refetchCustomerDetail,

    // Delete Customer Modal
    deleteCustomerModalOpen,
    deleteCustomerError,
    openDeleteCustomerModal,
    closeDeleteCustomerModal,
    confirmDeleteCustomer,
    isDeletingCustomer: deleteCustomerMutation.isPending,

    // Add / Edit Address Modal
    addressModalOpen,
    editingAddress,
    addressErrorMessage,
    openAddAddressModal,
    openEditAddressModal,
    closeAddressModal,
    handleSaveAddress,
    isSavingAddress: addAddressMutation.isPending || updateAddressMutation.isPending,

    // Remove Address Modal
    deleteAddressModalOpen,
    addressToDelete,
    deleteAddressError,
    openDeleteAddressModal,
    closeDeleteAddressModal,
    confirmDeleteAddress,
    isDeletingAddress: deleteAddressMutation.isPending,
  };

  return (
    <CustomerDetailContext.Provider value={value}>
      {children}
    </CustomerDetailContext.Provider>
  );
}

// ─── Custom Hook to consume CustomerDetailContext ────────────────────────────
export function useCustomerDetailContext() {
  const context = useContext(CustomerDetailContext);
  if (!context) {
    throw new Error('useCustomerDetailContext must be used within a CustomerDetailProvider');
  }
  return context;
}

export default CustomerDetailContext;
