import { useQuery, useMutation } from '@tanstack/react-query';
import { customerService } from './customerService';
import { queryClient } from '../client/queryClient';
import { getAuthToken } from '../client/sessionManager';

/**
 * Query Keys for Customer Data Caching
 * Organizes cache keys hierarchically so we can invalidate all or specific customer queries.
 */
export const CUSTOMER_QUERY_KEYS = {
  all: ['customers'],
  lists: () => [...CUSTOMER_QUERY_KEYS.all, 'list'],
  list: (params) => [...CUSTOMER_QUERY_KEYS.lists(), params],
  details: () => [...CUSTOMER_QUERY_KEYS.all, 'detail'],
  detail: (customerId) => [...CUSTOMER_QUERY_KEYS.details(), String(customerId)],
  addresses: (customerId) => [...CUSTOMER_QUERY_KEYS.all, 'addresses', String(customerId)],
};

// ─── Query Hooks ─────────────────────────────────────────────────────────────

/**
 * Gated to only run when the user has an active auth token.
 */
export const useCustomers = (params = {}, options = {}) => {
  return useQuery({
    queryKey: CUSTOMER_QUERY_KEYS.list(params),
    queryFn: () => customerService.getCustomers(params),
    enabled: Boolean(getAuthToken()) && (options.enabled ?? true),
    staleTime: 1000 * 60 * 2, // Cache fresh for 2 minutes
    ...options,
  });
};

/**
 * Hook to fetch complete customer detail (info, addresses, orders, invoices) by ID.
 * Gated to only run when user is authenticated and customerId is provided.
 */
export const useCustomerDetail = (customerId, options = {}) => {
  return useQuery({
    queryKey: CUSTOMER_QUERY_KEYS.detail(customerId),
    queryFn: () => customerService.getCustomerDetail(customerId),
    enabled: Boolean(getAuthToken()) && Boolean(customerId) && (options.enabled ?? true),
    staleTime: 1000 * 60 * 2,
    ...options,
  });
};

/**
 * Hook to fetch delivery addresses for a customer.
 */
export const useCustomerAddresses = (customerId, options = {}) => {
  return useQuery({
    queryKey: CUSTOMER_QUERY_KEYS.addresses(customerId),
    queryFn: () => customerService.getCustomerAddresses(customerId),
    enabled: Boolean(getAuthToken()) && Boolean(customerId) && (options.enabled ?? true),
    staleTime: 1000 * 60 * 2,
    ...options,
  });
};

// ─── Mutation Hooks (Customer CRUD) ──────────────────────────────────────────

/**
 * Hook to create a new customer.
 * Automatically refreshes customer queries on success.
 */
export const useCreateCustomer = (options = {}) => {
  return useMutation({
    mutationFn: (newCustomerData) => customerService.createCustomer(newCustomerData),
    // Place caller options first so custom onSuccess doesn't override cache invalidation
    ...options,
    onSuccess: (data, variables, context) => {
      // Invalidate customer lists so UI immediately updates
      queryClient.invalidateQueries({ queryKey: CUSTOMER_QUERY_KEYS.all });
      options.onSuccess?.(data, variables, context);
    },
  });
};

/**
 * Hook to update an existing customer.
 */
export const useUpdateCustomer = (options = {}) => {
  return useMutation({
    mutationFn: ({ customerId, customerData }) =>
      customerService.updateCustomer(customerId, customerData),
    ...options,
    onSuccess: (data, variables, context) => {
      queryClient.invalidateQueries({ queryKey: CUSTOMER_QUERY_KEYS.all });
      options.onSuccess?.(data, variables, context);
    },
  });
};

/**
 * Hook to delete a customer.
 * Invalidates customer lists and details on success.
 */
export const useDeleteCustomer = (options = {}) => {
  return useMutation({
    mutationFn: (customerId) => customerService.deleteCustomer(customerId),
    ...options,
    onSuccess: (data, variables, context) => {
      queryClient.invalidateQueries({ queryKey: CUSTOMER_QUERY_KEYS.all });
      options.onSuccess?.(data, variables, context);
    },
  });
};

// ─── Mutation Hooks (Customer Address CRUD) ──────────────────────────────────

/**
 * Hook to add a new delivery address for a customer.
 */
export const useAddCustomerAddress = (options = {}) => {
  return useMutation({
    mutationFn: ({ customerId, addressData }) =>
      customerService.addCustomerAddress(customerId, addressData),
    ...options,
    onSuccess: (data, variables, context) => {
      // Invalidate queries so addresses list re-fetches with the new address
      queryClient.invalidateQueries({ queryKey: CUSTOMER_QUERY_KEYS.all });
      options.onSuccess?.(data, variables, context);
    },
  });
};

/**
 * Hook to update a delivery address.
 */
export const useUpdateCustomerAddress = (options = {}) => {
  return useMutation({
    mutationFn: ({ addressId, addressData }) =>
      customerService.updateCustomerAddress(addressId, addressData),
    ...options,
    onSuccess: (data, variables, context) => {
      queryClient.invalidateQueries({ queryKey: CUSTOMER_QUERY_KEYS.all });
      options.onSuccess?.(data, variables, context);
    },
  });
};

/**
 * Hook to delete a delivery address.
 */
export const useDeleteCustomerAddress = (options = {}) => {
  return useMutation({
    mutationFn: (addressId) => customerService.deleteCustomerAddress(addressId),
    ...options,
    onSuccess: (data, variables, context) => {
      // Refresh customer data so deleted address disappears from view
      queryClient.invalidateQueries({ queryKey: CUSTOMER_QUERY_KEYS.all });
      options.onSuccess?.(data, variables, context);
    },
  });
};
