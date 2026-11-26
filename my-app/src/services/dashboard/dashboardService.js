import { getResource } from '../client/apiService';

/**
 * Dashboard Service
 *
 * Handles HTTP network requests for the Dashboard in the Bakery Management System.
 * Connects directly to the backend API at /api/Dashboard:
 * - GET /api/Dashboard: Returns aggregated KPIs, sales chart arrays (salesLabels, salesData),
 *   recent orders, and low-stock alerts.
 */
export const dashboardService = {
  /**
   * Fetch complete dashboard summary data.
   *
   * @returns {{
   *   ordersThisMonth: number,
   *   ordersChangePercent: number,
   *   ordersGoalCurrent: number,
   *   ordersGoalPercent: number,
   *   newCustomersThisMonth: number,
   *   todaysHeroes: Array<string>,
   *   extraHeroesCount: number,
   *   salesLabels: Array<string>,
   *   salesData: Array<number>,
   *   recentOrders: Array<{
   *     orderId: string,
   *     date: string,
   *     customer: string,
   *     items: string,
   *     deadline: string,
   *     status: string
   *   }>,
   *   stockAlerts: Array<{
   *     itemName: string,
   *     type: string,
   *     inStock: number,
   *     required: number
   *   }>
   * }>}
   */
  getDashboardSummary: async () => {
    return getResource('/Dashboard');
  },
};

export default dashboardService;
