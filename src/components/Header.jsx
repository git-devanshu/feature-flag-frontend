import { Menu } from 'lucide-react';
import { Breadcrumb } from './Breadcrumb';
import './Header.css';

/**
 * Header component with breadcrumb and mobile menu toggle
 */
export const Header = ({ onMenuToggle }) => {

  return (
    <header className="header">
      <div className="header-content">
        <button type="button" className="header-menu-toggle" onClick={onMenuToggle} aria-label="Open menu">
          <Menu strokeWidth={2} aria-hidden />
        </button>
        <Breadcrumb />
      </div>
    </header>
  );
};

