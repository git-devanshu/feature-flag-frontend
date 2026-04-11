import { Link, useLocation } from 'react-router-dom';
import { Home, LogOut } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import './Sidebar.css';

/**
 * Sidebar component with navigation
 */
export const Sidebar = ({ isOpen, onClose }) => {
  const location = useLocation();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    window.location.href = '/login';
  };

  const isActive = (path) => {
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  return (
    <>
      {isOpen && <div className="sidebar-overlay" onClick={onClose} />}
      <aside className={`sidebar ${isOpen ? 'sidebar-open' : ''}`}>
        <div className="sidebar-header">
          <h2 className="sidebar-logo">Feature Flags</h2>
          <button className="sidebar-close" onClick={onClose}>
            ×
          </button>
        </div>

        <div className="sidebar-content">
          <nav className="sidebar-nav">
            <Link
              to="/"
              className={`sidebar-nav-item ${isActive('/') && !location.pathname.startsWith('/projects/') ? 'active' : ''}`}
              onClick={onClose}
            >
              <span className="sidebar-nav-icon" aria-hidden>
                <Home className="nav-icon-svg" strokeWidth={2} />
              </span>
              <span>Dashboard</span>
            </Link>
          </nav>
        </div>

        <div className="sidebar-footer">
          <div className="sidebar-user">
            <div className="sidebar-user-avatar">
              {user?.name?.charAt(0).toUpperCase() || 'U'}
            </div>
            <div className="sidebar-user-info">
              <div className="sidebar-user-name">{user?.name || 'User'}</div>
              <div className="sidebar-user-email">{user?.email || ''}</div>
            </div>
          </div>
          <button type="button" className="sidebar-logout" onClick={handleLogout}>
            <LogOut strokeWidth={2} aria-hidden />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
};

