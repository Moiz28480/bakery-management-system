import { useQuery, useMutation } from '@tanstack/react-query';
import { categoryService } from './categoryService';
import { queryClient } from '../client/queryClient';
import { getAuthToken } from '../client/sessionManager';

/**
 * Query Keys for Category Caching
 * Organizes React Query cache keys hierarchically for easy tracking and invalidation.
 */
export const CATEGORY_QUERY_KEYS = {
  all: ['categories'],
  list: (params) => [...CATEGORY_QUERY_KEYS.all, 'list', params],
  detail: (categoryId) => [...CATEGORY_QUERY_KEYS.all, 'detail', String(categoryId)],
  // Alias for backward compatibility with catalog keys
  categories: (params) => [...CATEGORY_QUERY_KEYS.all, 'list', params],
  categoryDetail: (categoryId) => [...CATEGORY_QUERY_KEYS.all, 'detail', String(categoryId)],
};

// ─── Query Hooks ─────────────────────────────────────────────────────────────


export const useItemCategories = (params = {}, options = {}) => {
  return useQuery({
    queryKey: CATEGORY_QUERY_KEYS.list(params),
    queryFn: () => categoryService.getCategories(params),
    enabled: Boolean(getAuthToken()) && (options.enabled ?? true),
    staleTime: 1000 * 60 * 5, // 5 minutes cache
    ...options,
  });
};


export const useCategoryDetail = (categoryId, options = {}) => {
  return useQuery({
    queryKey: CATEGORY_QUERY_KEYS.detail(categoryId),
    queryFn: () => categoryService.getCategory(categoryId),
    enabled: Boolean(getAuthToken()) && Boolean(categoryId) && (options.enabled ?? true),
    staleTime: 1000 * 60 * 5,
    ...options,
  });
};

export const useCreateCategory = (options = {}) => {
  return useMutation({
    mutationFn: (categoryData) => categoryService.createCategory(categoryData),
    // Place options before onSuccess so custom callbacks do not overwrite cache invalidation
    ...options,
    onSuccess: (data, variables, context) => {
      // Invalidate both category queries and catalog queries (for dropdowns/tabs)
      queryClient.invalidateQueries({ queryKey: CATEGORY_QUERY_KEYS.all });
      queryClient.invalidateQueries({ queryKey: ['catalog'] });
      options.onSuccess?.(data, variables, context);
    },
  });
};

/**
 * Hook to update an existing category.
 *
 * @param {Object} options - Additional React Query mutation options
 */
export const useUpdateCategory = (options = {}) => {
  return useMutation({
    mutationFn: ({ categoryId, categoryData }) =>
      categoryService.updateCategory(categoryId, categoryData),
    ...options,
    onSuccess: (data, variables, context) => {
      queryClient.invalidateQueries({ queryKey: CATEGORY_QUERY_KEYS.all });
      queryClient.invalidateQueries({ queryKey: ['catalog'] });
      options.onSuccess?.(data, variables, context);
    },
  });
};

/**
 * Hook to delete a category permanently.
 *
 * @param {Object} options - Additional React Query mutation options
 */
export const useDeleteCategory = (options = {}) => {
  return useMutation({
    mutationFn: (categoryId) => categoryService.deleteCategory(categoryId),
    ...options,
    onSuccess: (data, variables, context) => {
      queryClient.invalidateQueries({ queryKey: CATEGORY_QUERY_KEYS.all });
      queryClient.invalidateQueries({ queryKey: ['catalog'] });
      options.onSuccess?.(data, variables, context);
    },
  });
};
