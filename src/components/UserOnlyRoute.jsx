import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { SYSTEM_ADMIN } from '../constants/roles';

/**
 * Allows only non–system-admin users (main app dashboard and projects).
 */
export const UserOnlyRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner">Loading...</div>
      </div>
    );
  }

  if (user?.role === SYSTEM_ADMIN) {
    return <Navigate to="/adminconsole" replace />;
  }

  return children;
};
