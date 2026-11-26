import { useQuery, useMutation } from '@tanstack/react-query';
import { invoiceService } from './invoiceService';
import { queryClient } from '../client/queryClient';
import { getAuthToken } from '../client/sessionManager';

/**
 * Query Keys for Invoice Data Caching
 * Organizes cache keys hierarchically so we can invalidate all or specific invoice queries.
 */
export const INVOICE_QUERY_KEYS = {
  all: ['invoices'],
  lists: () => [...INVOICE_QUERY_KEYS.all, 'list'],
  list: (params) => [...INVOICE_QUERY_KEYS.lists(), params],
  details: () => [...INVOICE_QUERY_KEYS.all, 'detail'],
  detail: (invoiceId) => [...INVOICE_QUERY_KEYS.details(), String(invoiceId)],
};

// ─── Query Hooks ─────────────────────────────────────────────────────────────

/**
 * Hook to fetch paginated invoices list with search and status filtering.
 * Gated to only run when the user is logged in.
 *
 * @param {Object} params - Query parameters { Page, PageSize, Search, Status }
 * @param {Object} options - Additional React Query options
 */
export const useInvoices = (params = {}, options = {}) => {
  return useQuery({
    queryKey: INVOICE_QUERY_KEYS.list(params),
    queryFn: () => invoiceService.getInvoices(params),
    enabled: Boolean(getAuthToken()) && (options.enabled ?? true),
    staleTime: 1000 * 60 * 2, // 2 minutes fresh cache
    ...options,
  });
};

/**
 * Hook to fetch complete details for a single invoice by its ID.
 * Gated by active auth token and a valid invoiceId.
 *
 * @param {number|string} invoiceId - Unique ID of the invoice
 * @param {Object} options - Additional React Query options
 */
export const useInvoiceDetail = (invoiceId, options = {}) => {
  return useQuery({
    queryKey: INVOICE_QUERY_KEYS.detail(invoiceId),
    queryFn: () => invoiceService.getInvoiceDetail(invoiceId),
    enabled: Boolean(getAuthToken()) && Boolean(invoiceId) && (options.enabled ?? true),
    staleTime: 1000 * 60 * 2,
    ...options,
  });
};

// ─── Mutation Hooks ──────────────────────────────────────────────────────────

/**
 * Hook to mark an invoice as paid.
 * Automatically invalidates invoice queries so the list and detail views update immediately.
 *
 * @param {Object} options - Additional React Query mutation options
 */
export const useMarkInvoicePaid = (options = {}) => {
  return useMutation({
    mutationFn: (invoiceId) => invoiceService.markInvoiceAsPaid(invoiceId),
    // Place options before onSuccess so custom callbacks do not overwrite cache invalidation
    ...options,
    onSuccess: (data, variables, context) => {
      // Invalidate invoice cache to refresh status on both list and detail pages
      queryClient.invalidateQueries({ queryKey: INVOICE_QUERY_KEYS.all });
      options.onSuccess?.(data, variables, context);
    },
  });
};
