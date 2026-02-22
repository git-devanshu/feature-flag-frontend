import { Link, useLocation } from 'react-router-dom';
import './Breadcrumb.css';

/**
 * Breadcrumb component for navigation
 */
export const Breadcrumb = () => {
  const location = useLocation();
  const paths = location.pathname.split('/').filter(Boolean);

  const getBreadcrumbName = (path, index, allPaths) => {
    if (index === 0 && path === '') return 'Dashboard';
    if (path === 'projects' && index === 0) return 'Projects';
    if (allPaths[index - 1] === 'projects' && index === 1) {
      // This is a project ID, we might want to fetch the project name
      return path;
    }
    return path.charAt(0).toUpperCase() + path.slice(1);
  };

  const buildPath = (index) => {
    return '/' + paths.slice(0, index + 1).join('/');
  };

  return (
    <nav className="breadcrumb" aria-label="Breadcrumb">
      <ol className="breadcrumb-list">
        <li className="breadcrumb-item">
          <Link to="/" className="breadcrumb-link">
            Dashboard
          </Link>
        </li>
        {paths.map((path, index) => {
          const isLast = index === paths.length - 1;
          const pathTo = buildPath(index);
          const name = getBreadcrumbName(path, index, paths);

          return (
            <li key={index} className="breadcrumb-item">
              <span className="breadcrumb-separator">/</span>
              {isLast ? (
                <span className="breadcrumb-current">{name}</span>
              ) : (
                <Link to={pathTo} className="breadcrumb-link">
                  {name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

