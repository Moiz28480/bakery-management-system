/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useMemo, useEffect } from 'react';
import { useOrders, useDeleteOrder } from '../services/orders/useOrderQueries';
import { formatErrorMessage } from '../services/client/apiService';

const OrderListContext = createContext(null);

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
 * Format ISO date string into "DD-MM-YYYY".
 */
function formatDate(dateString) {
  if (!dateString) return '—';
  try {
    const d = new Date(dateString);
    if (isNaN(d.getTime())) return String(dateString).split('T')[0];
    const day = String(d.getDate()).padStart(2, '0');
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const year = d.getFullYear();
    return `${day}-${month}-${year}`;
  } catch {
    return String(dateString);
  }
}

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

export function OrderListProvider({ children }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [deadlineFilter, setDeadlineFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  // Reset to first page when any search or filter criteria change
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCurrentPage(1);
  }, [searchQuery, deadlineFilter, statusFilter]);

  // Query live orders list from backend API
  const {
    data: ordersData,
    isLoading,
    isError,
    error,
    refetch,
  } = useOrders({
    Page: currentPage,
    PageSize: pageSize,
    Search: searchQuery.trim() || undefined,
  });

  // Mutation to delete/cancel an order
  const deleteOrderMutation = useDeleteOrder();

  const totalCount = ordersData?.totalCount || 0;
  const totalPages = Math.max(1, ordersData?.totalPages || (totalCount > 0 ? Math.ceil(totalCount / pageSize) : 1));

  // Transform raw backend order items into presentation objects
  const rawOrders = useMemo(() => {
    if (!ordersData?.items || !Array.isArray(ordersData.items)) {
      return [];
    }

    return ordersData.items.map((ord, idx) => {
      // Status normalization: handles both numeric enum (0-3) and string values
      let normalizedStatus = 'PENDING';
      const rawStatus = ord.status !== undefined ? ord.status : ord.orderStatus;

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

      // Order type and delivery icon
      const rawType = ord.orderType || ord.deliveryMethod || 'Pickup';
      const isDelivery = String(rawType).toLowerCase().includes('deliv');
      const orderType = isDelivery ? 'Delivery' : 'Pickup';
      const orderTypeIcon = isDelivery ? '🚚' : '📦';

      // Total price formatting
      const priceNum = Number(ord.totalPrice ?? 0);
      const totalPriceStr = `$${priceNum.toFixed(2)}`;

      // Total items label
      const itemsCount = ord.totalItems ?? ord.itemsCount ?? 1;
      const itemsLabel = ord.itemsSummary || (ord.totalItems != null ? `${itemsCount} item${itemsCount > 1 ? 's' : ''}` : '1 item');

      return {
        id: ord.orderId || ord.id || idx + 1,
        orderId: String(ord.orderId || ord.id || ''),
        customer: (ord.customerName || ord.customer || 'N/A').trim(),
        customerName: (ord.customerName || ord.customer || 'N/A').trim(),
        items: itemsLabel,
        totalItems: itemsCount,
        totalPrice: totalPriceStr,
        rawPrice: priceNum,
        orderType,
        orderTypeIcon,
        dateAdded: formatDate(ord.dateAdded || ord.orderDate || ord.createdAt),
        rawDateAdded: ord.dateAdded || ord.orderDate || ord.createdAt,
        deadline: formatDateTime(ord.deadline || ord.orderDeadline),
        rawDeadline: ord.deadline || ord.orderDeadline,
        status: normalizedStatus,
      };
    });
  }, [ordersData]);

  // Apply client-side secondary filters (status filter and deadline filter)
  const filteredOrders = useMemo(() => {
    return rawOrders.filter((order) => {
      // Status filter
      if (statusFilter && statusFilter.trim()) {
        const targetStatus = statusFilter.toUpperCase().trim();
        if (order.status.toUpperCase() !== targetStatus) {
          return false;
        }
      }

      // Deadline filter
      if (deadlineFilter && deadlineFilter.trim()) {
        const filterVal = deadlineFilter.toLowerCase().trim();
        const matches =
          order.deadline.toLowerCase().includes(filterVal) ||
          (order.rawDeadline && String(order.rawDeadline).toLowerCase().includes(filterVal)) ||
          order.dateAdded.toLowerCase().includes(filterVal);
        if (!matches) {
          return false;
        }
      }

      return true;
    });
  }, [rawOrders, statusFilter, deadlineFilter]);

  // Delete handler
  const deleteOrder = async (orderId) => {
    return deleteOrderMutation.mutateAsync(orderId);
  };

  const value = {
    orders: rawOrders,
    filteredOrders,
    searchQuery,
    setSearchQuery,
    deadlineFilter,
    setDeadlineFilter,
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
    queryError: error ? formatErrorMessage(error, 'Failed to load orders') : '',
    isDeleting: deleteOrderMutation.isPending,
    deleteOrder,
    refetch,
  };

  return (
    <OrderListContext.Provider value={value}>
      {children}
    </OrderListContext.Provider>
  );
}

export function useOrderListContext() {
  const context = useContext(OrderListContext);
  if (!context) {
    throw new Error('useOrderListContext must be used within an OrderListProvider');
  }
  return context;
}
