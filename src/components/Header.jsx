import { Breadcrumb } from './Breadcrumb';
import './Header.css';

/**
 * Header component with breadcrumb and mobile menu toggle
 */
export const Header = ({ onMenuToggle }) => {

  return (
    <header className="header">
      <div className="header-content">
        <button className="header-menu-toggle" onClick={onMenuToggle}>
          <span>☰</span>
        </button>
        <Breadcrumb />
      </div>
    </header>
  );
};

