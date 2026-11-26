import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { getAuthToken } from '../services/client/sessionManager';

/**
 * Route guard component that protects authenticated pages.
 * Redirects unauthenticated users to /login preserving the requested location.
 */
export default function ProtectedRoute() {
  const token = getAuthToken();
  const location = useLocation();

  if (!token) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <Outlet />;
}
