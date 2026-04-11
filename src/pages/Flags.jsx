import { useEffect, useState } from 'react';
import { AlertCircle, Check, Flag, Search, X } from 'lucide-react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { flagService } from '../services/flagService';
import { FlagWizardProvider } from '../contexts/FlagWizardContext';
import { FlagWizardModal } from '../components/FlagWizardModal';
import { ConfirmationModal } from '../components/ConfirmationModal';
import './Flags.css';

/**
 * Flags listing page component
 */
const FlagsContent = () => {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const [flags, setFlags] = useState([]);
  const [filteredFlags, setFilteredFlags] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all'); // all, enabled, disabled
  const [typeFilter, setTypeFilter] = useState('all'); // all, boolean, multivariate
  const [currentPage, setCurrentPage] = useState(1);
  const [wizardOpen, setWizardOpen] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [flagToDelete, setFlagToDelete] = useState(null);
  const itemsPerPage = 10;

  useEffect(() => {
    const fetchFlags = async () => {
      try {
        setLoading(true);
        const data = await flagService.getFlagsByProject(projectId);
        setFlags(data);
        setFilteredFlags(data);
        setError('');
      } catch (err) {
        setError(err.response?.data?.message || err.message || 'Failed to load flags');
      } finally {
        setLoading(false);
      }
    };

    fetchFlags();
  }, [projectId]);

  // Filter and search flags
  useEffect(() => {
    let filtered = [...flags];

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (flag) =>
          flag.name.toLowerCase().includes(query) ||
          flag.key.toLowerCase().includes(query) ||
          (flag.description && flag.description.toLowerCase().includes(query))
      );
    }

    // Status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter((flag) => {
        if (statusFilter === 'enabled') {
          return flag.enabled || Object.values(flag.environments).some((env) => env.enabled);
        } else {
          return !flag.enabled && !Object.values(flag.environments).some((env) => env.enabled);
        }
      });
    }

    // Type filter
    if (typeFilter !== 'all') {
      filtered = filtered.filter((flag) => flag.type === typeFilter);
    }

    setFilteredFlags(filtered);
    setCurrentPage(1); // Reset to first page when filters change
  }, [flags, searchQuery, statusFilter, typeFilter]);

  const handleToggleStatus = async (flagId) => {
    try {
      const flag = flags.find((f) => f.id === flagId);
      if (!flag) return;

      // Toggle the main enabled state
      const updatedFlag = await flagService.updateFlag(flagId, {
        enabled: !flag.enabled,
      });
      setFlags(flags.map((f) => (f.id === flagId ? updatedFlag : f)));
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to toggle flag status');
    }
  };

  const handleDelete = async (flagId) => {
    try {
      await flagService.deleteFlag(flagId);
      setFlags(flags.filter((f) => f.id !== flagId));
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to delete flag');
    }
  };

  const handleDeleteClick = (flagId) => {
    setFlagToDelete(flagId);
    setShowDeleteConfirm(true);
  };

  const handleCreateFlag = async (flagData) => {
    try {
      const newFlag = await flagService.createFlag(projectId, flagData);
      setFlags([...flags, newFlag]);
      setWizardOpen(false);
      setError('');
      // Navigate to the new flag detail page
      navigate(`/projects/${projectId}/flags/${newFlag.id}`);
    } catch (err) {
      throw new Error(err.response?.data?.message || err.message || 'Failed to create flag');
    }
  };

  // Pagination
  const totalPages = Math.ceil(filteredFlags.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedFlags = filteredFlags.slice(startIndex, endIndex);

  const getFlagStatus = (flag) => {
    if (flag.enabled) return 'enabled';
    if (Object.values(flag.environments).some((env) => env.enabled)) return 'partial';
    return 'disabled';
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner">Loading flags...</div>
      </div>
    );
  }

  return (
    <div className="flags-page">
      <div className="flags-header">
        <div>
          <h1>Feature Flags</h1>
          <p className="flags-subtitle">Manage feature flags for this project</p>
        </div>
        <button className="btn btn-primary" onClick={() => setWizardOpen(true)}>
          + Create Flag
        </button>
      </div>

      {error && (
        <div className="error-message">
          {error}
          <button onClick={() => setError('')} className="error-close">
            ×
          </button>
        </div>
      )}

      <div className="flags-filters">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search flags by name, key, or description..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
          <span className="search-icon" aria-hidden>
            <Search strokeWidth={2} />
          </span>
        </div>
        <div className="filter-group">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Status</option>
            <option value="enabled">Enabled</option>
            <option value="disabled">Disabled</option>
          </select>
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Types</option>
            <option value="boolean">Boolean</option>
            <option value="multivariate">Multivariate</option>
          </select>
        </div>
      </div>

      <div className="flags-table-container">
        <table className="flags-table">
          <thead>
            <tr>
              <th>Status</th>
              <th>Name</th>
              <th>Key</th>
              <th>Type</th>
              <th>Description</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginatedFlags.length === 0 ? (
              <tr>
                <td colSpan="6" className="empty-state-cell">
                  <div className="empty-state">
                    <div className="empty-state-icon" aria-hidden>
                      <Flag strokeWidth={1.25} />
                    </div>
                    <h3>No flags found</h3>
                    <p>
                      {searchQuery || statusFilter !== 'all' || typeFilter !== 'all'
                        ? 'Try adjusting your filters'
                        : 'Create your first feature flag to get started!'}
                    </p>
                    {!searchQuery && statusFilter === 'all' && typeFilter === 'all' && (
                      <button className="btn btn-primary" onClick={() => setWizardOpen(true)}>
                        Create Your First Flag
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ) : (
              paginatedFlags.map((flag) => {
                const status = getFlagStatus(flag);
                return (
                  <tr key={flag.id}>
                    <td>
                      <label className="status-toggle">
                        <input
                          type="checkbox"
                          checked={status === 'enabled' || status === 'partial'}
                          onChange={() => handleToggleStatus(flag.id)}
                        />
                        <span className={`status-badge status-${status}`}>
                          {status === 'enabled' ? (
                            <>
                              <Check strokeWidth={2.5} aria-hidden />
                              Enabled
                            </>
                          ) : status === 'partial' ? (
                            <>
                              <AlertCircle strokeWidth={2} aria-hidden />
                              Partial
                            </>
                          ) : (
                            <>
                              <X strokeWidth={2} aria-hidden />
                              Disabled
                            </>
                          )}
                        </span>
                      </label>
                    </td>
                    <td>
                      <Link
                        to={`/projects/${projectId}/flags/${flag.id}`}
                        className="flag-name-link"
                      >
                        {flag.name}
                      </Link>
                    </td>
                    <td>
                      <code className="flag-key">{flag.key}</code>
                    </td>
                    <td>
                      <span className={`type-badge type-${flag.type}`}>
                        {flag.type === 'boolean' ? 'Boolean' : 'Multivariate'}
                      </span>
                    </td>
                    <td>
                      <span className="flag-description">
                        {flag.description || 'No description'}
                      </span>
                    </td>
                    <td>
                      <div className="flag-actions">
                        <Link
                          to={`/projects/${projectId}/flags/${flag.id}`}
                          className="btn btn-sm btn-secondary"
                        >
                          View
                        </Link>
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => handleDeleteClick(flag.id)}
                          title="Delete flag"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="pagination">
          <button
            className="btn btn-secondary"
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
          >
            Previous
          </button>
          <span className="pagination-info">
            Page {currentPage} of {totalPages} ({filteredFlags.length} flags)
          </span>
          <button
            className="btn btn-secondary"
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
          >
            Next
          </button>
        </div>
      )}

      {wizardOpen && (
        <FlagWizardModal
          isOpen={wizardOpen}
          onClose={() => setWizardOpen(false)}
          onSubmit={handleCreateFlag}
          projectId={projectId}
        />
      )}

      <ConfirmationModal
        isOpen={showDeleteConfirm}
        onClose={() => {
          setShowDeleteConfirm(false);
          setFlagToDelete(null);
        }}
        onConfirm={() => {
          if (flagToDelete) {
            handleDelete(flagToDelete);
            setFlagToDelete(null);
          }
        }}
        title="Delete Flag"
        message="Are you sure you want to delete this flag? This action cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
        variant="danger"
      />
    </div>
  );
};

/**
 * Flags page with wizard provider wrapper
 */
const FlagsWrapper = () => {
  return (
    <FlagWizardProvider>
      <FlagsContent />
    </FlagWizardProvider>
  );
};

/**
 * Flags page export
 */
export const Flags = FlagsWrapper;

