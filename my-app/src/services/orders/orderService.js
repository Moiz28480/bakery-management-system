import {
  getResource,
  postResource,
  putResource,
  deleteResource,
} from '../client/apiService';

export const orderService = {
  
  getOrders: async (params = {}) => {
    const queryParameters = {};

    if (params.Page) {
      queryParameters.Page = params.Page;
    }
    if (params.PageSize) {
      queryParameters.PageSize = params.PageSize;
    }
    if (params.Search && params.Search.trim()) {
      queryParameters.Search = params.Search.trim();
    }
    if (params.CategoryId) {
      queryParameters.CategoryId = params.CategoryId;
    }

    return getResource('/Orders', queryParameters);
  },

  getOrderDetail: async (orderId) => {
    return getResource(`/Orders/${orderId}`);
  },

  
  createOrder: async (orderData) => {
    const payload = {
      customerId: Number(orderData.customerId),
      deliveryMethod: orderData.deliveryMethod || 'Pickup',
      deliveryAddressId: orderData.deliveryAddressId ? Number(orderData.deliveryAddressId) : null,
      orderDeadline: orderData.orderDeadline || new Date().toISOString(),
      paymentMethod: orderData.paymentMethod || 'Cash',
      orderStatus: orderData.orderStatus || 'Pending',
      totalPrice: Number(orderData.totalPrice ?? 0),
      items: Array.isArray(orderData.items)
        ? orderData.items.map((item) => ({
            ItemId: Number(item.ItemId || item.itemId || item.id),
            Quantity: Number(item.Quantity || item.quantity || 1),
            PerItemPrice: Number(item.PerItemPrice || item.perItemPrice || item.price || 0),
            VatRate: Number(item.VatRate || item.vatRate || 0),
            TotalPrice: Number(item.TotalPrice || item.totalPrice || item.total || 0),
          }))
        : [],
    };

    return postResource('/Orders', payload);
  },

  deleteOrder: async (orderId) => {
    return deleteResource(`/Orders/${orderId}`);
  },
};

export default orderService;
