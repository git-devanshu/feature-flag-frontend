import { NavLink } from 'react-router-dom';
import { ClipboardList, LogOut, Server, Users } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import './AdminSidebar.css';

export const AdminSidebar = ({ isOpen, onClose }) => {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    window.location.href = '/login';
  };

  return (
    <>
      {isOpen && <div className="admin-sidebar-overlay" onClick={onClose} aria-hidden="true" />}
      <aside className={`admin-sidebar ${isOpen ? 'admin-sidebar-open' : ''}`}>
        <div className="admin-sidebar-header">
          <h2 className="admin-sidebar-logo">Admin</h2>
          <button type="button" className="admin-sidebar-close" onClick={onClose} aria-label="Close menu">
            ×
          </button>
        </div>

        <nav className="admin-sidebar-nav">
          <NavLink
            to="/adminconsole/users"
            className={({ isActive }) => `admin-sidebar-link${isActive ? ' active' : ''}`}
            onClick={onClose}
            end
          >
            <span className="admin-sidebar-icon" aria-hidden>
              <Users className="nav-icon-svg" strokeWidth={2} />
            </span>
            <span>Users</span>
          </NavLink>
          <NavLink
            to="/adminconsole/environments"
            className={({ isActive }) => `admin-sidebar-link${isActive ? ' active' : ''}`}
            onClick={onClose}
          >
            <span className="admin-sidebar-icon" aria-hidden>
              <Server className="nav-icon-svg" strokeWidth={2} />
            </span>
            <span>Environments</span>
          </NavLink>
          <NavLink
            to="/adminconsole/logs"
            className={({ isActive }) => `admin-sidebar-link${isActive ? ' active' : ''}`}
            onClick={onClose}
          >
            <span className="admin-sidebar-icon" aria-hidden>
              <ClipboardList className="nav-icon-svg" strokeWidth={2} />
            </span>
            <span>Logs</span>
          </NavLink>
        </nav>

        <div className="admin-sidebar-footer">
          <div className="admin-sidebar-user">
            <div className="admin-sidebar-avatar">{user?.name?.charAt(0).toUpperCase() || 'A'}</div>
            <div className="admin-sidebar-user-meta">
              <div className="admin-sidebar-user-name">{user?.name || 'Admin'}</div>
              <div className="admin-sidebar-user-email">{user?.email || ''}</div>
            </div>
          </div>
          <button type="button" className="admin-sidebar-logout" onClick={handleLogout}>
            <LogOut strokeWidth={2} aria-hidden />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
};
