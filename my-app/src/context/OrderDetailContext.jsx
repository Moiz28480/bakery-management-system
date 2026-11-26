import { createContext, useContext, useState, useMemo, useEffect } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { useOrderDetail, useOrders, useDeleteOrder } from '../services/orders/useOrderQueries';
import { formatErrorMessage } from '../services/client/apiService';
import { showToast } from '../components/common-components';

const OrderDetailContext = createContext(null);

// Status numeric enum mapping per @docs/API_INTEGRATION_SPEC.md:
// 0 = "PENDING", 1 = "IN PROGRESS", 2 = "IN PROGRESS", 3 = "COMPLETED"
const ORDER_STATUS_MAP = {
  0: 'PENDING',
  1: 'IN PROGRESS',
  2: 'IN PROGRESS',
  3: 'COMPLETED',
  4: 'CANCELLED',
  5: 'CANCELLED',
};

/**
 * Format ISO datetime string into "DD-MM-YYYY, HH:mm".
 */
function formatDateTime(dateString) {
  if (!dateString) return '—';
  try {
    const d = new Date(dateString);
    if (isNaN(d.getTime())) return String(dateString);
    const day = String(d.getDate()).padStart(2, '0');
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const year = d.getFullYear();
    const hours = String(d.getHours()).padStart(2, '0');
    const minutes = String(d.getMinutes()).padStart(2, '0');
    return `${day}-${month}-${year}, ${hours}:${minutes}`;
  } catch {
    return String(dateString);
  }
}

export function OrderDetailProvider({ children }) {
  const navigate = useNavigate();

  // Read order ID from route params (:id) or query param (?id=)
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const queryParamId = searchParams.get('id');

  // If no order ID was given in the URL, fetch the first order from the list as a fallback
  const { data: listData } = useOrders(
    { Page: 1, PageSize: 1 },
    { enabled: !id && !queryParamId }
  );

  const fallbackId = listData?.items?.[0]?.orderId;
  const activeOrderId = id || queryParamId || fallbackId;

  // Query full order details from the API
  const {
    data: orderData,
    isLoading,
    isError,
    error,
    refetch,
  } = useOrderDetail(activeOrderId, {
    enabled: Boolean(activeOrderId),
  });

  // Mutation to delete / cancel the order
  const deleteOrderMutation = useDeleteOrder();

  // Modal State for Delete
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null); // { type: 'order' } or { type: 'item', item: ... }

  // Customer information presentation object
  const customer = useMemo(() => {
    if (!orderData) {
      return {
        name: 'Loading...',
        email: '—',
        phone: '—',
        vat: '—',
        peppol: '—',
      };
    }

    return {
      name: (orderData.customerName || orderData.customer?.name || 'N/A').trim(),
      email: orderData.customerEmail || orderData.customer?.email || orderData.email || '—',
      phone: orderData.customerPhone || orderData.customer?.phone || orderData.phone || '—',
      vat: orderData.customerVatNumber || orderData.vatNumber || orderData.vat || orderData.customer?.vatNumber || '—',
      peppol: orderData.customerPeppolAddress || orderData.peppolAddress || orderData.peppol || orderData.customer?.peppolAddress || '—',
    };
  }, [orderData]);

  // Order meta information presentation object
  const orderInfo = useMemo(() => {
    if (!orderData) {
      return {
        status: 'PENDING',
        deadline: '—',
        paymentMethod: '—',
        deliveryMethod: '🚚 Delivery',
        deliveryAddress: '—',
      };
    }

    // Status normalization: checks orderStatus (returned by GET /Orders/{id}) or status
    let normalizedStatus = 'PENDING';
    const rawStatus = orderData.orderStatus !== undefined ? orderData.orderStatus : orderData.status;

    if (rawStatus !== undefined && rawStatus !== null) {
      if (typeof rawStatus === 'number' || (!isNaN(rawStatus) && !isNaN(parseFloat(rawStatus)))) {
        const num = Number(rawStatus);
        normalizedStatus = ORDER_STATUS_MAP[num] || 'PENDING';
      } else {
        const s = String(rawStatus).toUpperCase().trim();
        if (s === 'INPROGRESS' || s === 'IN_PROGRESS' || s === 'IN-PROGRESS' || s === 'PROCESSING') {
          normalizedStatus = 'IN PROGRESS';
        } else if (s === 'COMPLETED' || s === 'COMPLETE') {
          normalizedStatus = 'COMPLETED';
        } else {
          normalizedStatus = s;
        }
      }
    }

    // Delivery method formatting
    const rawDelivery = orderData.deliveryMethod || orderData.orderType || 'Delivery';
    const isDelivery = String(rawDelivery).toLowerCase().includes('deliv');
    const deliveryMethod = isDelivery ? '🚚 Delivery' : '📦 Pickup';

    // Delivery address text
    let deliveryAddress = orderData.deliveryAddress || orderData.address || orderData.deliveryAddressText;
    if (!deliveryAddress && orderData.deliveryAddressId) {
      deliveryAddress = `Address #${orderData.deliveryAddressId}`;
    }
    if (!deliveryAddress) {
      deliveryAddress = isDelivery ? 'Standard Delivery Address' : 'Store Pickup (No delivery address required)';
    }

    return {
      status: normalizedStatus,
      deadline: formatDateTime(orderData.deadline || orderData.orderDeadline),
      paymentMethod: orderData.paymentMethod || 'Paid (Cash/Card)',
      deliveryMethod,
      deliveryAddress,
    };
  }, [orderData]);

  // Transform order items from backend
  const apiItems = useMemo(() => {
    const rawItems = orderData?.items || orderData?.orderItems;
    if (!rawItems || !Array.isArray(rawItems)) {
      return [];
    }

    return rawItems.map((item, idx) => {
      const quantity = Number(item.quantity ?? item.Quantity ?? 1);
      const unitPrice = Number(item.perItemPrice ?? item.price ?? item.PerItemPrice ?? 0);
      const vatRateVal = item.vatRate ?? item.VatRate ?? 5;
      const vatRateStr = typeof vatRateVal === 'number' && vatRateVal < 1 && vatRateVal > 0
        ? `${Math.round(vatRateVal * 100)}%`
        : `${vatRateVal}%`;

      let totalNum = Number(item.totalPrice ?? item.total ?? item.TotalPrice ?? 0);
      if (!totalNum && unitPrice) {
        const vatFactor = vatRateVal > 1 ? vatRateVal / 100 : vatRateVal;
        totalNum = quantity * unitPrice * (1 + vatFactor);
      }

      return {
        id: item.itemId || item.id || item.ItemId || idx + 1,
        name: item.itemName || item.name || item.ItemName || 'Bakery Item',
        quantity,
        price: `$${unitPrice.toFixed(2)}`,
        numericPrice: unitPrice,
        vatRate: vatRateStr,
        total: `$${totalNum.toFixed(2)}`,
        numericTotal: totalNum,
      };
    });
  }, [orderData]);

  // Local state for items (allows local UI item deletion)
  const [items, setItems] = useState([]);

  // Sync API items when loaded
  useEffect(() => {
    if (apiItems.length > 0) {
      setItems(apiItems);
    }
  }, [apiItems]);

  // Total calculation
  const totalCharges = useMemo(() => {
    if (orderData?.totalCharges !== undefined && orderData?.totalCharges !== null) {
      return `$${Number(orderData.totalCharges).toFixed(2)}`;
    }
    if (orderData?.totalPrice !== undefined && orderData?.totalPrice !== null) {
      return `$${Number(orderData.totalPrice).toFixed(2)}`;
    }
    const sum = items.reduce((acc, it) => acc + (it.numericTotal || 0), 0);
    return `$${sum.toFixed(2)}`;
  }, [orderData, items]);

  const openDeleteOrderModal = () => {
    setDeleteTarget({ type: 'order' });
    setDeleteModalOpen(true);
  };

  const openDeleteItemModal = (item) => {
    setDeleteTarget({ type: 'item', item });
    setDeleteModalOpen(true);
  };

  const closeDeleteModal = () => {
    setDeleteModalOpen(false);
    setDeleteTarget(null);
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;

    if (deleteTarget.type === 'order') {
      try {
        if (activeOrderId) {
          await deleteOrderMutation.mutateAsync(activeOrderId);
          showToast('success', 'Order deleted successfully');
        }
        setDeleteModalOpen(false);
        setDeleteTarget(null);
        navigate('/orders-list');
      } catch (err) {
        console.error('Failed to delete order:', err);
        showToast('error', formatErrorMessage(err, 'Failed to delete order'));
      }
    } else if (deleteTarget.type === 'item' && deleteTarget.item) {
      setItems((prev) => prev.filter((it) => it.id !== deleteTarget.item.id));
      setDeleteModalOpen(false);
      setDeleteTarget(null);
    }
  };

  const value = {
    orderId: activeOrderId,
    customer,
    orderInfo,
    items,
    totalCharges,
    isLoading: isLoading || (!activeOrderId && !listData),
    isError,
    detailError: error ? formatErrorMessage(error, 'Failed to load order details') : '',
    isDeleting: deleteOrderMutation.isPending,
    deleteModalOpen,
    deleteTarget,
    openDeleteOrderModal,
    openDeleteItemModal,
    closeDeleteModal,
    confirmDelete,
    refetch,
  };

  return (
    <OrderDetailContext.Provider value={value}>
      {children}
    </OrderDetailContext.Provider>
  );
}

export function useOrderDetailContext() {
  const context = useContext(OrderDetailContext);
  if (!context) {
    throw new Error('useOrderDetailContext must be used within an OrderDetailProvider');
  }
  return context;
}
