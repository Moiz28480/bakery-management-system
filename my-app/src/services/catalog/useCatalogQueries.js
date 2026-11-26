import { useQuery, useMutation } from '@tanstack/react-query';
import { catalogService } from './catalogService';
import { queryClient } from '../client/queryClient';
import { getAuthToken } from '../client/sessionManager';

/**
 * Query Keys for Catalog / Items Caching
 * Organizes cache keys hierarchically for easy invalidation.
 */
export const CATALOG_QUERY_KEYS = {
  all: ['catalog'],
  items: (params) => [...CATALOG_QUERY_KEYS.all, 'items', params],
  itemDetail: (itemId) => [...CATALOG_QUERY_KEYS.all, 'itemDetail', String(itemId)],
  categories: (params) => [...CATALOG_QUERY_KEYS.all, 'categories', params],
  categoryDetail: (categoryId) => [...CATALOG_QUERY_KEYS.all, 'categoryDetail', String(categoryId)],
};

// ─── Query Hooks ─────────────────────────────────────────────────────────────

/**
 * Hook to fetch catalog items with search and category filters.
 * Backend returns `{ items: [...], categories: [...] }`.
 * Gated to only run when the user is authenticated.
 */
export const useItems = (params = {}, options = {}) => {
  return useQuery({
    queryKey: CATALOG_QUERY_KEYS.items(params),
    queryFn: () => catalogService.getItems(params),
    enabled: Boolean(getAuthToken()) && (options.enabled ?? true),
    staleTime: 1000 * 60 * 2, // 2 minutes fresh cache
    ...options,
  });
};

/**
 * Hook to fetch complete details for a single item.
 * Gated by active auth token and valid itemId.
 */
export const useItemDetail = (itemId, options = {}) => {
  return useQuery({
    queryKey: CATALOG_QUERY_KEYS.itemDetail(itemId),
    queryFn: () => catalogService.getItemDetail(itemId),
    enabled: Boolean(getAuthToken()) && Boolean(itemId) && (options.enabled ?? true),
    staleTime: 1000 * 60 * 2,
    ...options,
  });
};




// ─── Mutation Hooks ──────────────────────────────────────────────────────────

/**
 * Hook to create a new catalog item with image upload.
 * Refreshes all catalog queries upon success.
 */
export const useCreateItem = (options = {}, onError) => {
  return useMutation({
    mutationFn: (itemData) => catalogService.createItem(itemData),
    // Place options before onSuccess so custom callbacks do not skip cache invalidation
    ...options,
    onSuccess: (data, variables, context) => {
      // Invalidate catalog and category caches so UI updates immediately
      queryClient.invalidateQueries({ queryKey: CATALOG_QUERY_KEYS.all });
      queryClient.invalidateQueries({ queryKey: ['categories'] });
      queryClient.refetchQueries({ queryKey: CATALOG_QUERY_KEYS.all });
      queryClient.refetchQueries({ queryKey: ['categories'] });
      options.onSuccess?.(data, variables, context);
    },
    onError: (error, variables, context) => {
      options.onError?.(error, variables, context);
      onError?.(error, variables, context);
    },
  });
};

/**
 * Hook to update an item's stock quantity.
 */
export const useUpdateItemStock = (options = {}, onError) => {
  return useMutation({
    mutationFn: ({ itemId, updateData }) =>
      catalogService.updateItemStock(itemId, updateData),
    ...options,
    onSuccess: (data, variables, context) => {
      queryClient.invalidateQueries({ queryKey: CATALOG_QUERY_KEYS.all });
      queryClient.invalidateQueries({ queryKey: ['categories'] });
      queryClient.refetchQueries({ queryKey: CATALOG_QUERY_KEYS.all });
      queryClient.refetchQueries({ queryKey: ['categories'] });
      options.onSuccess?.(data, variables, context);
    },
    onError: (error, variables, context) => {
      options.onError?.(error, variables, context);
      onError?.(error, variables, context);
    },
  });
};

/**
 * Hook to update an item's details (name, category, price, stock, etc.).
 */
export const useUpdateItem = (options = {}, onError) => {
  return useMutation({
    mutationFn: ({ itemId, updateData }) =>
      catalogService.updateItem(itemId, updateData),
    ...options,
    onSuccess: (data, variables, context) => {
      queryClient.invalidateQueries({ queryKey: CATALOG_QUERY_KEYS.all });
      queryClient.invalidateQueries({ queryKey: ['categories'] });
      queryClient.refetchQueries({ queryKey: CATALOG_QUERY_KEYS.all });
      queryClient.refetchQueries({ queryKey: ['categories'] });
      options.onSuccess?.(data, variables, context);
    },
    onError: (error, variables, context) => {
      options.onError?.(error, variables, context);
      onError?.(error, variables, context);
    },
  });
};

/**
 * Hook to permanently delete an item.
 */
export const useDeleteItem = (options = {}, onError) => {
  return useMutation({
    mutationFn: (itemId) => catalogService.deleteItem(itemId),
    ...options,
    onSuccess: (data, variables, context) => {
      queryClient.invalidateQueries({ queryKey: CATALOG_QUERY_KEYS.all });
      queryClient.invalidateQueries({ queryKey: ['categories'] });
      options.onSuccess?.(data, variables, context);
    },
    onError: (error, variables, context) => {
      options.onError?.(error, variables, context);
      onError?.(error, variables, context);
    },
  });
};


