import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { SYSTEM_ADMIN } from '../constants/roles';

/**
 * Requires authentication and role SYSTEM_ADMIN.
 */
export const AdminRoute = ({ children }) => {
  const { isAuthenticated, user, loading } = useAuth();

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner">Loading...</div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (user?.role !== SYSTEM_ADMIN) {
    return <Navigate to="/" replace />;
  }

  return children;
};
