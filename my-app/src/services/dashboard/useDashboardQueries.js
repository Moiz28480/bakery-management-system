import { useQuery } from '@tanstack/react-query';
import { dashboardService } from './dashboardService';
import { getAuthToken } from '../client/sessionManager';


export const DASHBOARD_QUERY_KEYS = {
  all: ['dashboard'],
  summary: () => [...DASHBOARD_QUERY_KEYS.all, 'summary'],
};


export const useDashboardSummary = (options = {}) => {
  return useQuery({
    queryKey: DASHBOARD_QUERY_KEYS.summary(),
    queryFn: () => dashboardService.getDashboardSummary(),
    enabled: Boolean(getAuthToken()) && (options.enabled ?? true),
    staleTime: 1000 * 60 * 2,
    ...options,
  });
};
export const useDashboard = useDashboardSummary;
