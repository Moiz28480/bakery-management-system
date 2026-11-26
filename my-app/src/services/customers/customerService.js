import {
  getResource,
  postResource,
  putResource,
  deleteResource,
} from '../client/apiService';

/**
 * Customer Service
 * 
 * Handles all HTTP network requests for Customers and Customer Addresses.
 * Connects directly to the backend API at /api/CustomersApi.
 */
export const customerService = {
  
  getCustomers: async (params = {}) => {
    // Only send defined query parameters to keep the URL clean
    const queryParameters = {};
    if (params.Page) queryParameters.Page = params.Page;
    if (params.PageSize) queryParameters.PageSize = params.PageSize;
    if (params.Search && params.Search.trim()) {
      queryParameters.Search = params.Search.trim();
    }

    return getResource('/CustomersApi', queryParameters);
  },

  
  getCustomerDetail: async (customerId) => {
    return getResource(`/CustomersApi/${customerId}`);
  },

  createCustomer: async (customerData) => {
    const payload = {
      name: customerData.name?.trim() || '',
      email: customerData.email?.trim() || '',
      phone: customerData.phone?.trim() || '',
      vatNumber: customerData.vatNumber?.trim() || null,
      peppolAddress: customerData.peppolAddress?.trim() || null,
      notes: customerData.notes?.trim() || null,
    };

    return postResource('/CustomersApi', payload);
  },


  updateCustomer: async (customerId, customerData) => {
    const payload = {
      name: customerData.name?.trim() || '',
      email: customerData.email?.trim() || '',
      phone: customerData.phone?.trim() || '',
      vatNumber: customerData.vatNumber?.trim() || null,
      peppolAddress: customerData.peppolAddress?.trim() || null,
      notes: customerData.notes?.trim() || null,
    };

    return putResource(`/CustomersApi/${customerId}`, payload);
  },

  
  deleteCustomer: async (customerId) => {
    return deleteResource(`/CustomersApi/${customerId}`);
  },

  getCustomerAddresses: async (customerId) => {
    return getResource(`/CustomersApi/${customerId}/addresses`);
  },

  
  addCustomerAddress: async (customerId, addressData) => {
    const payload = {
      customerId: Number(customerId),
      addressType: addressData.addressType || addressData.type || addressData.title || 'Billing Address',
      fullAddress: addressData.fullAddress || addressData.address || '',
    };

    return postResource(`/CustomersApi/${customerId}/addresses`, payload);
  },

 
  updateCustomerAddress: async (addressId, addressData) => {
    const payload = {
      addressType: addressData.addressType || addressData.type || addressData.title || 'Billing Address',
      fullAddress: addressData.fullAddress || addressData.address || '',
    };

    return putResource(`/CustomersApi/addresses/${addressId}`, payload);
  },

  deleteCustomerAddress: async (addressId) => {
    return deleteResource(`/CustomersApi/addresses/${addressId}`);
  },
};

export default customerService;
