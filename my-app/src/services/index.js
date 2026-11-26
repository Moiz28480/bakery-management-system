// Client & session
export * from './client/createApiClient';
export * from './client/apiService';
export * from './client/errorTypes';
export * from './client/sessionManager';
export * from './client/queryClient';

// Auth module
export * from './auth/authService';
export * from './auth/useAuthQueries';

// Customers module
export * from './customers/customerService';
export * from './customers/useCustomerQueries';

// Catalog module
export * from './catalog/catalogService';
export * from './catalog/useCatalogQueries';

// Category module
export * from './category/categoryService';
export * from './category/useCategoryQueries';

// Invoices module
export * from './invoices/invoiceService';
export * from './invoices/useInvoiceQueries';

// Orders module
export * from './orders/orderService';
export * from './orders/useOrderQueries';

// Dashboard module
export * from './dashboard/dashboardService';
export * from './dashboard/useDashboardQueries';
