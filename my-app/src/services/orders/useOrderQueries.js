import { useQuery, useMutation } from '@tanstack/react-query';
import { orderService } from './orderService';
import { queryClient } from '../client/queryClient';
import { getAuthToken } from '../client/sessionManager';

export const ORDER_QUERY_KEYS = {
  all: ['orders'],
  lists: () => [...ORDER_QUERY_KEYS.all, 'list'],
  list: (params) => [...ORDER_QUERY_KEYS.lists(), params],
  details: () => [...ORDER_QUERY_KEYS.all, 'detail'],
  detail: (orderId) => [...ORDER_QUERY_KEYS.details(), String(orderId)],
};

export const useOrders = (params = {}, options = {}) => {
  return useQuery({
    queryKey: ORDER_QUERY_KEYS.list(params),
    queryFn: () => orderService.getOrders(params),
    enabled: Boolean(getAuthToken()) && (options.enabled ?? true),
    staleTime: 1000 * 60 * 2, // 2 minutes fresh cache
    ...options,
  });
};

export const useOrderDetail = (orderId, options = {}) => {
  return useQuery({
    queryKey: ORDER_QUERY_KEYS.detail(orderId),
    queryFn: () => orderService.getOrderDetail(orderId),
    enabled: Boolean(getAuthToken()) && Boolean(orderId) && (options.enabled ?? true),
    staleTime: 1000 * 60 * 2,
    ...options,
  });
};

export const useCreateOrder = (options = {}) => {
  return useMutation({
    mutationFn: (orderData) => orderService.createOrder(orderData),
    // Place options before onSuccess so custom callbacks do not skip cache invalidation
    ...options,
    onSuccess: (data, variables, context) => {
      queryClient.invalidateQueries({ queryKey: ORDER_QUERY_KEYS.all });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
      queryClient.invalidateQueries({ queryKey: ['customers'] });
      queryClient.invalidateQueries({ queryKey: ['invoices'] });
      options.onSuccess?.(data, variables, context);
    },
  });
};

export const useDeleteOrder = (options = {}) => {
  return useMutation({
    mutationFn: (orderId) => orderService.deleteOrder(orderId),
    ...options,
    onSuccess: (data, variables, context) => {
      queryClient.invalidateQueries({ queryKey: ORDER_QUERY_KEYS.all });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
      queryClient.invalidateQueries({ queryKey: ['customers'] });
      queryClient.invalidateQueries({ queryKey: ['invoices'] });
      options.onSuccess?.(data, variables, context);
    },
  });
};
