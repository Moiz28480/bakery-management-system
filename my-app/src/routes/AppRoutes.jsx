import { Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import theme from '../context/theme';
import { DashboardProvider } from '../context/DashboardContext';
import { AppLayout } from '../components/common-components';
import ProtectedRoute from './ProtectedRoute';
import Login from '../pages/login/Login';
import EmailVerify from '../pages/login/EmailVerify';
import LoginOtp from '../pages/login/LoginOtp';
import ResetPassword from '../pages/login/ResetPassword';
import Dashboard from '../pages/dashboard/Dashboard';
import ItemList from '../pages/item-list/ItemList';
import OrderList from '../pages/order-list/OrderList';
import CreateOrder from '../pages/create-order/CreateOrder';
import OrderDetail from '../pages/order-detail/OrderDetail';
import ItemCategories from '../pages/item-categories/ItemCategories';
import InvoiceList from '../pages/invoice-list/InvoiceList';
import InvoiceDetail from '../pages/invoice-detail/InvoiceDetail';
import CustomerList from '../pages/customer-list/CustomerList';
import CustomerDetail from '../pages/customer-detail/CustomerDetail';

export default function AppRoutes() {
  return (
    <Routes>
      {/* ── Public Auth Routes ── */}
      <Route path="/login" element={<Login />} />
      <Route path="/email-verify" element={<EmailVerify />} />
      <Route path="/login-otp" element={<LoginOtp />} />
      <Route path="/otp" element={<LoginOtp />} />

      {/* Reset Password routes */}
      <Route path="/login-forget-pass" element={<ResetPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route path="/forget-password" element={<ResetPassword />} />

      {/* ── Protected Authenticated Routes with Global AppLayout ── */}
      <Route element={<ProtectedRoute />}>
        <Route
          element={
            <ThemeProvider theme={theme}>
              <DashboardProvider>
                <AppLayout />
              </DashboardProvider>
            </ThemeProvider>
          }
        >
          {/* Default authenticated route */}
          <Route path="/" element={<Navigate to="/login" replace />} />

          {/* Dashboard route */}
          <Route path="/dashboard" element={<Dashboard />} />

          {/* Customer List routes */}
          <Route path="/customer-list" element={<CustomerList />} />
          <Route path="/customers-list" element={<CustomerList />} />
          <Route path="/customers" element={<CustomerList />} />

          {/* Customer Detail routes */}
          <Route path="/customer-detail" element={<CustomerDetail />} />
          <Route path="/customer-details" element={<CustomerDetail />} />
          <Route path="/customer-detail/:id" element={<CustomerDetail />} />
          <Route path="/customer-details/:id" element={<CustomerDetail />} />
          <Route path="/customers/:id" element={<CustomerDetail />} />

          {/* Item List routes */}
          <Route path="/item-list" element={<ItemList />} />
          <Route path="/items" element={<ItemList />} />

          {/* Item Categories routes */}
          <Route path="/item-categories" element={<ItemCategories />} />
          <Route path="/categories" element={<ItemCategories />} />

          {/* Orders List routes */}
          <Route path="/orders-list" element={<OrderList />} />
          <Route path="/order-list" element={<OrderList />} />
          <Route path="/orders" element={<OrderList />} />

          {/* Invoices List routes */}
          <Route path="/invoices-list" element={<InvoiceList />} />
          <Route path="/invoice-list" element={<InvoiceList />} />
          <Route path="/invoices" element={<InvoiceList />} />
          <Route path="/receipts" element={<InvoiceList />} />

          {/* Invoice Detail routes */}
          <Route path="/invoice-detail" element={<InvoiceDetail />} />
          <Route path="/invoice-details" element={<InvoiceDetail />} />
          <Route path="/invoice-detail/:id" element={<InvoiceDetail />} />
          <Route path="/invoice-details/:id" element={<InvoiceDetail />} />
          <Route path="/invoices/:id" element={<InvoiceDetail />} />

          {/* Create Order routes */}
          <Route path="/create-order" element={<CreateOrder />} />
          <Route path="/create-new-order" element={<CreateOrder />} />
          <Route path="/orders/create" element={<CreateOrder />} />

          {/* Order Detail routes */}
          <Route path="/order-detail" element={<OrderDetail />} />
          <Route path="/order-details" element={<OrderDetail />} />
          <Route path="/order-detail/:id" element={<OrderDetail />} />
          <Route path="/order-details/:id" element={<OrderDetail />} />
          <Route path="/orders/:id" element={<OrderDetail />} />
        </Route>
      </Route>

      {/* Default fallback redirects to /login */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
