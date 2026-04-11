import { Menu } from 'lucide-react';
import './AdminHeader.css';

export const AdminHeader = ({ onMenuToggle }) => {
  return (
    <header className="admin-header">
      <div className="admin-header-content">
        <button type="button" className="admin-header-menu-toggle" onClick={onMenuToggle} aria-label="Open menu">
          <Menu strokeWidth={2} aria-hidden />
        </button>
        <h1 className="admin-header-title">Admin console</h1>
      </div>
    </header>
  );
};
