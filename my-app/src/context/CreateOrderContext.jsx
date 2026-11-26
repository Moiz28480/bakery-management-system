import { createContext, useContext, useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCustomers, useCustomerAddresses } from '../services/customers/useCustomerQueries';
import { useItems } from '../services/catalog/useCatalogQueries';
import { useCreateOrder } from '../services/orders/useOrderQueries';
import { formatErrorMessage } from '../services/client/apiService';
import { showToast } from '../components/common-components';

const CreateOrderContext = createContext(null);

export function CreateOrderProvider({ children }) {
  const navigate = useNavigate();

  // ── 1. Live Data Queries ──────────────────────────────────────────────────
  // Fetch available customers for the Customer select dropdown
  const { data: customersData, isLoading: isLoadingCustomers } = useCustomers({
    Page: 1,
    PageSize: 100,
  });

  // Fetch available catalog items for the Item select dropdown
  const { data: itemsData, isLoading: isLoadingItems } = useItems({
    Page: 1,
    PageSize: 100,
  });

  // Mutation to submit the new order to POST /api/Orders
  const createOrderMutation = useCreateOrder();

  // ── 2. Form Fields State ──────────────────────────────────────────────────
  const [selectedCustomerId, setSelectedCustomerId] = useState('');
  const [customer, setCustomer] = useState(''); // Display value / select value
  const [deliveryMethod, setDeliveryMethod] = useState('delivery'); // 'pickup' | 'delivery'
  const [deliveryAddress, setDeliveryAddress] = useState(''); // Address type or title
  const [deliveryAddressId, setDeliveryAddressId] = useState(null); // Address ID for backend
  const [deliveryAddressText, setDeliveryAddressText] = useState(''); // Full address text
  const [orderDeadline, setOrderDeadline] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Paid (Cash/Card)');
  const [orderStatus, setOrderStatus] = useState('Pending');

  // Item selector & quantity counter
  const [selectedItemName, setSelectedItemName] = useState('');
  const [quantity, setQuantity] = useState(0);
  const [orderItems, setOrderItems] = useState([]);

  // Modal State for Delete
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);

  // Form error message
  const [formError, setFormError] = useState('');

  // ── 3. Transform Customers ────────────────────────────────────────────────
  const availableCustomers = useMemo(() => {
    const rawList = Array.isArray(customersData) ? customersData : customersData?.items;
    if (!Array.isArray(rawList)) {
      return [];
    }
    return rawList.map((cust) => {
      const rawId = cust.customerId ?? cust.id;
      const trimmedName = (cust.name || 'Unnamed Customer').trim();
      const phoneOrEmail = cust.phone || cust.email || `#${rawId}`;
      return {
        id: rawId,
        customerId: rawId,
        name: trimmedName,
        phone: cust.phone || '',
        email: cust.email || '',
        label: `${trimmedName} (${phoneOrEmail})`,
        peppolAddress: cust.peppolAddress || '',
      };
    });
  }, [customersData]);

  // Handle customer selection change
  const handleCustomerChange = (selectedVal) => {
    setCustomer(selectedVal);
    // Find customer by id or label
    const found = availableCustomers.find(
      (c) => String(c.customerId) === String(selectedVal) || c.label === selectedVal
    );
    if (found) {
      setSelectedCustomerId(found.customerId);
      // Reset address selection when customer changes so it picks from the new customer's addresses
      setDeliveryAddress('');
      setDeliveryAddressId(null);
      setDeliveryAddressText(found.peppolAddress || '');
    } else {
      setSelectedCustomerId(selectedVal);
      setDeliveryAddress('');
      setDeliveryAddressId(null);
      setDeliveryAddressText('');
    }
  };

  // ── 4. Customer Addresses ─────────────────────────────────────────────────
  const { data: customerAddressesData } = useCustomerAddresses(selectedCustomerId, {
    enabled: Boolean(selectedCustomerId),
  });

  // Prepare available delivery addresses for selected customer
  const availableAddresses = useMemo(() => {
    const rawAddresses = Array.isArray(customerAddressesData)
      ? customerAddressesData
      : customerAddressesData?.items;

    // If backend returns real customer address objects from dbo.Addresses:
    if (Array.isArray(rawAddresses) && rawAddresses.length > 0) {
      return rawAddresses.map((addr) => ({
        id: addr.addressId ?? addr.id,
        isReal: true,
        type: addr.addressType || addr.type || 'Delivery Address',
        fullAddress: addr.fullAddress || addr.address || 'Address on file',
      }));
    }

    // Fallback display options when customer has no addresses in dbo.Addresses yet
    // Note: id is explicitly null so we do NOT send fake foreign keys like 1, 2, or 3
    const selectedCust = availableCustomers.find(
      (c) => String(c.customerId) === String(selectedCustomerId)
    );
    const defaultAddress = selectedCust?.peppolAddress || 'Customer Address on File';

    return [
      { id: null, isReal: false, type: 'Office Address', fullAddress: defaultAddress },
      { id: null, isReal: false, type: 'Billing Address', fullAddress: defaultAddress },
      { id: null, isReal: false, type: 'Home Address', fullAddress: defaultAddress },
    ];
  }, [customerAddressesData, selectedCustomerId, availableCustomers]);

  // Set default address when addresses load or customer changes
  useEffect(() => {
    if (availableAddresses.length > 0 && !deliveryAddress) {
      const first = availableAddresses[0];
      setDeliveryAddress(first.type);
      setDeliveryAddressId(first.isReal ? first.id : null);
      setDeliveryAddressText(first.fullAddress);
    }
  }, [availableAddresses, deliveryAddress]);

  // Handle address select change
  const handleAddressChange = (addressType) => {
    setDeliveryAddress(addressType);
    const found = availableAddresses.find(
      (a) => a.type === addressType || String(a.id) === String(addressType)
    );
    if (found) {
      setDeliveryAddressId(found.isReal ? found.id : null);
      setDeliveryAddressText(found.fullAddress);
    }
  };

  // ── 5. Available Catalog Items ────────────────────────────────────────────
  const availableItems = useMemo(() => {
    const rawList = Array.isArray(itemsData) ? itemsData : itemsData?.items;
    if (!Array.isArray(rawList)) {
      return [];
    }
    return rawList.map((it) => {
      const rawId = it.itemId ?? it.id;
      // Determine VAT percentage (handles both decimal e.g. 0.2 and percent e.g. 20)
      let vatPercent = 5;
      if (it.vatRate !== undefined && it.vatRate !== null) {
        const num = Number(it.vatRate);
        if (num > 0 && num <= 1) {
          vatPercent = Math.round(num * 100);
        } else if (num > 1) {
          vatPercent = Math.round(num);
        } else if (num === 0) {
          vatPercent = 0;
        }
      }

      return {
        id: rawId,
        itemId: rawId,
        name: it.name || 'Bakery Item',
        price: Number(it.price || 0),
        inStock: Number(it.inStock ?? it.totalStock ?? 0),
        vatPercent,
        vat: `${vatPercent}%`,
      };
    });
  }, [itemsData]);

  // Quantity controls
  const increaseQty = () => setQuantity((prev) => prev + 1);
  const decreaseQty = () => setQuantity((prev) => Math.max(0, prev - 1));

  // Add line item to order
  const addItem = () => {
    if (!selectedItemName || quantity <= 0) return;
    const found = availableItems.find(
      (i) => i.name === selectedItemName || String(i.id) === String(selectedItemName)
    );
    const price = found ? found.price : 10.00;
    const vatPercent = found ? found.vatPercent : 5;
    const subtotal = price * quantity;
    // VAT-inclusive line total per spec: Quantity * PerItemPrice * (1 + VatRate / 100)
    const lineTotal = parseFloat((subtotal + subtotal * (vatPercent / 100)).toFixed(2));

    const newItem = {
      id: orderItems.length > 0 ? Math.max(...orderItems.map((i) => i.id)) + 1 : 1,
      ItemId: found ? found.id : 1,
      name: found ? found.name : selectedItemName,
      quantity,
      price,
      vat: `${vatPercent}%`,
      vatRatePercent: vatPercent,
      total: lineTotal,
      displayTotal: `$${lineTotal.toFixed(2)}`,
    };

    setOrderItems((prev) => [...prev, newItem]);
    setSelectedItemName('');
    setQuantity(0);
    setFormError('');
  };

  // Delete line item modal controls
  const confirmDeleteItem = (item) => {
    setItemToDelete(item);
    setDeleteModalOpen(true);
  };

  const handleDeleteItem = () => {
    if (itemToDelete) {
      setOrderItems((prev) => prev.filter((i) => i.id !== itemToDelete.id));
      setItemToDelete(null);
    }
    setDeleteModalOpen(false);
  };

  const cancelDeleteItem = () => {
    setItemToDelete(null);
    setDeleteModalOpen(false);
  };

  // Grand total calculation: sum of all VAT-inclusive row totals
  const totalCharges = useMemo(() => {
    const sum = orderItems.reduce((acc, item) => acc + (item.total || 0), 0);
    return sum.toFixed(2);
  }, [orderItems]);

  // ── 6. Save Order Handler ─────────────────────────────────────────────────
  const handleSaveOrder = async () => {
    setFormError('');

    // Validation 1: Customer must be selected
    if (!selectedCustomerId) {
      setFormError('Please select a customer for this order.');
      return;
    }

    // Validation 2: At least one item must be added
    if (orderItems.length === 0) {
      setFormError('Please add at least one item to the order.');
      return;
    }

    // Build CreateOrderDto per API specification
    const isPickup = deliveryMethod === 'pickup';

    // Robust deadline ISO date parsing
    let deadlineIso = new Date().toISOString();
    if (orderDeadline && orderDeadline.trim()) {
      const parsed = new Date(orderDeadline.trim());
      if (!isNaN(parsed.getTime())) {
        deadlineIso = parsed.toISOString();
      }
    }

    // If pickup or no real registered address ID in dbo.Addresses, send null
    const validAddressId = isPickup || !deliveryAddressId ? null : Number(deliveryAddressId);

    const payload = {
      customerId: Number(selectedCustomerId),
      deliveryMethod: isPickup ? 'Pickup' : 'Delivery',
      deliveryAddressId: validAddressId,
      orderDeadline: deadlineIso,
      paymentMethod: paymentMethod || 'Paid (Cash/Card)',
      orderStatus: orderStatus || 'Pending',
      totalPrice: parseFloat(totalCharges),
      items: orderItems.map((item) => ({
        ItemId: Number(item.ItemId || item.id),
        Quantity: Number(item.quantity),
        PerItemPrice: Number(item.price),
        VatRate: Number(item.vatRatePercent ?? 5),
        TotalPrice: Number(item.total),
      })),
    };

    try {
      await createOrderMutation.mutateAsync(payload);
      showToast('success', 'Order created successfully');
      // Navigate to orders list on success
      navigate('/orders-list');
    } catch (err) {
      console.error('Failed to create order:', err);
      const msg = formatErrorMessage(err, 'Failed to create order. Please verify all details and try again.');
      setFormError(msg);
      showToast('error', msg);
    }
  };

  const value = {
    // Customers
    availableCustomers,
    isLoadingCustomers,
    selectedCustomerId,
    customer,
    setCustomer: handleCustomerChange,

    // Delivery & Addresses
    deliveryMethod,
    setDeliveryMethod,
    deliveryAddress,
    setDeliveryAddress: handleAddressChange,
    deliveryAddressId,
    deliveryAddressText,
    availableAddresses,

    // Order Meta
    orderDeadline,
    setOrderDeadline,
    paymentMethod,
    setPaymentMethod,
    orderStatus,
    setOrderStatus,

    // Items
    availableItems,
    isLoadingItems,
    selectedItemName,
    setSelectedItemName,
    quantity,
    setQuantity,
    increaseQty,
    decreaseQty,
    addItem,
    orderItems,
    confirmDeleteItem,
    handleDeleteItem,
    cancelDeleteItem,
    deleteModalOpen,
    itemToDelete,
    totalCharges,

    // Actions & Status
    handleSaveOrder,
    isSaving: createOrderMutation.isPending,
    formError,
  };

  return (
    <CreateOrderContext.Provider value={value}>
      {children}
    </CreateOrderContext.Provider>
  );
}

export function useCreateOrderContext() {
  const context = useContext(CreateOrderContext);
  if (!context) {
    throw new Error('useCreateOrderContext must be used within a CreateOrderProvider');
  }
  return context;
}
