import {
  getResource,
  putResource,
} from '../client/apiService';

/**
 * Invoice Service
 *
 * Handles HTTP network requests for invoices in the Bakery Management System.
 * Connects directly to the backend API at /api/Invoices:
 * - GET /api/Invoices (paginated list with search and filters)
 * - GET /api/Invoices/{id} (complete invoice detail with line items and customer info)
 * - PUT /api/Invoices/{id}/mark-as-paid (mark an unpaid invoice as paid)
 */
export const invoiceService = {
  /**
   * Fetch a paginated list of invoices with optional search and status filtering.
   *
   * @param {Object} params - Query parameters
   * @param {number} [params.Page=1] - Current page number
   * @param {number} [params.PageSize=10] - Number of invoices per page
   * @param {string} [params.Search] - Search term matching invoice number or customer name
   * @param {string} [params.Status] - Status filter ('Paid' or 'Unpaid')
   * @returns {Promise<{ items: Array, totalCount: number, page: number, pageSize: number, totalPages: number }>}
   */
  getInvoices: async (params = {}) => {
    // Only send defined query parameters to keep the request clean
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
    if (params.Status && params.Status.trim()) {
      queryParameters.Status = params.Status.trim();
    }

    return getResource('/Invoices', queryParameters);
  },

  /**
   * Fetch complete details for a single invoice by its unique ID.
   * Returns invoice metadata, customer billing details, order dates, and line items.
   *
   * @param {number|string} invoiceId - The unique ID of the invoice
   * @returns {Promise<{
   *   invoiceId: number,
   *   status: string,
   *   customerName: string,
   *   invoiceDate: string,
   *   orderDate: string,
   *   dueDate: string,
   *   dueInDays: number,
   *   orderIds: string,
   *   items: Array<{ itemId: number, itemName: string, quantity: number, perItemPrice: number, totalPrice: number }>,
   *   grandTotal: number,
   *   totalAmount: number,
   *   customerEmail: string,
   *   customerPhone: string,
   *   vatNumber: string,
   *   peppolAddress: string,
   *   billingAddress: string
   * }>}
   */
  getInvoiceDetail: async (invoiceId) => {
    return getResource(`/Invoices/${invoiceId}`);
  },

  /**
   * Mark an unpaid invoice as paid.
   *
   * @param {number|string} invoiceId - The ID of the invoice to mark as paid
   * @returns {Promise<void>} Returns 204 No Content on success
   */
  markInvoiceAsPaid: async (invoiceId) => {
    return putResource(`/Invoices/${invoiceId}/mark-as-paid`, {});
  },
};

export default invoiceService;
