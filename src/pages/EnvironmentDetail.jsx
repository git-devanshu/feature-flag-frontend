import { useEffect, useState } from 'react';
import { ArrowLeft, Check, Clipboard, Flag, RefreshCw } from 'lucide-react';
import { useParams, Link, useLocation } from 'react-router-dom';
import { environmentService } from '../services/environmentService';
import { flagService } from '../services/flagService';
import { FlagWizardProvider } from '../contexts/FlagWizardContext';
import { FlagWizardModal } from '../components/FlagWizardModal';
import { ConfirmationModal } from '../components/ConfirmationModal';
import './EnvironmentDetail.css';

/**
 * Environment detail page component
 */
const EnvironmentDetailContent = () => {
  const { environmentId } = useParams();
  const location = useLocation();
  // Get environment and project data from navigation state if available
  const environmentFromState = location.state?.environment;
  const projectFromState = location.state?.project;
  const [environment, setEnvironment] = useState(environmentFromState || null);
  const [project] = useState(projectFromState || null);
  const [flags, setFlags] = useState([]);
  const [loading, setLoading] = useState(!environmentFromState); // Only show loading if we don't have environment data
  const [error, setError] = useState('');
  const [wizardOpen, setWizardOpen] = useState(false);
  const [wizardMode, setWizardMode] = useState('create');
  const [wizardEditFlagId, setWizardEditFlagId] = useState(null);
  const [wizardInitialFlag, setWizardInitialFlag] = useState(null);
  const [regenerating, setRegenerating] = useState(false);
  const [copiedApiKey, setCopiedApiKey] = useState(false);
  const [showRegenerateConfirm, setShowRegenerateConfirm] = useState(false);
  const [showDeleteFlagConfirm, setShowDeleteFlagConfirm] = useState(false);
  const [flagToDelete, setFlagToDelete] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // If environment data wasn't passed via state, fetch it
        if (!environmentFromState) {
          setLoading(true);
          const envData = await environmentService.getEnvironmentById(environmentId);
          setEnvironment(envData);
        } else {
          setLoading(true);
        }
        
        // Always fetch flags using the correct endpoint
        const flagsData = await flagService.getFlagsByEnvironment(environmentId);
        setFlags(flagsData);
        setError('');
      } catch (err) {
        setError(err.response?.data?.message || err.message || 'Failed to load environment data');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [environmentId, environmentFromState]);

  const handleRegenerateApiKey = async () => {
    try {
      setRegenerating(true);
      const updatedEnv = await environmentService.regenerateApiKey(environmentId);
      setEnvironment(updatedEnv);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to regenerate API key');
    } finally {
      setRegenerating(false);
    }
  };

  const handleCopyApiKey = () => {
    if (environment?.apiKey) {
      navigator.clipboard.writeText(environment.apiKey);
      setCopiedApiKey(true);
      setTimeout(() => setCopiedApiKey(false), 2000);
    }
  };

  const handleCreateFlag = async (envId, flagData) => {
    try {
      await flagService.createFlag(envId, flagData);
      const flagsData = await flagService.getFlagsByEnvironment(environmentId);
      setFlags(flagsData);
      setWizardOpen(false);
      setWizardMode('create');
      setWizardEditFlagId(null);
      setWizardInitialFlag(null);
      setError('');
    } catch (err) {
      throw new Error(err.response?.data?.message || err.message || 'Failed to create flag');
    }
  };

  const handleUpdateFlag = async (envId, flagData) => {
    if (!wizardEditFlagId) {
      throw new Error('Missing flag id for update');
    }
    try {
      await flagService.updateFlag(wizardEditFlagId, {
        environmentId: envId,
        flagKey: flagData.flagKey,
        flagName: flagData.flagName,
        description: flagData.description,
        flagType: flagData.flagType,
        flagRules: flagData.flagRules,
      });
      const flagsData = await flagService.getFlagsByEnvironment(environmentId);
      setFlags(flagsData);
      setWizardOpen(false);
      setWizardMode('create');
      setWizardEditFlagId(null);
      setWizardInitialFlag(null);
      setError('');
    } catch (err) {
      throw new Error(err.response?.data?.message || err.message || 'Failed to update flag');
    }
  };

  const handleWizardSubmit = async (envId, flagData) => {
    if (wizardMode === 'edit') {
      await handleUpdateFlag(envId, flagData);
    } else {
      await handleCreateFlag(envId, flagData);
    }
  };

  const openCreateWizard = () => {
    setWizardMode('create');
    setWizardEditFlagId(null);
    setWizardInitialFlag(null);
    setWizardOpen(true);
  };

  const openEditWizard = (flag) => {
    const flagId = flag?.id ?? flag?.flagId;
    if (!flagId) {
      setError('This flag is missing an id and cannot be edited.');
      return;
    }
    setWizardMode('edit');
    setWizardEditFlagId(flagId);
    setWizardInitialFlag(flag);
    setWizardOpen(true);
    setError('');
  };

  const handleDeleteFlag = async (flagId) => {
    try {
      await flagService.deleteFlag(flagId);
      setFlags(flags.filter((f) => f.id !== flagId));
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to delete flag');
    }
  };

  const handleDeleteFlagClick = (flagId) => {
    setFlagToDelete(flagId);
    setShowDeleteFlagConfirm(true);
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner">Loading environment...</div>
      </div>
    );
  }

  if (!environment) {
    return (
      <div className="error-container">
        <div className="error-message">Environment not found</div>
        <Link to="/" className="btn btn-primary">
          Back to Dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="environment-detail">
      <div className="environment-header">
        <div className="environment-header-info">
          <Link to="/" className="back-link">
            <ArrowLeft size={18} strokeWidth={2} aria-hidden />
            Back to Dashboard
          </Link>
          <h1>{environment.name}</h1>
        </div>
      </div>

      {error && (
        <div className="error-message">
          {error}
          <button onClick={() => setError('')} className="error-close">
            ×
          </button>
        </div>
      )}

      <div className="environment-content">
        <div className="environment-info-grid">
          <div className="info-card">
            <div className="info-card-header">
              <h3>Environment Details</h3>
            </div>
            <div className="info-card-body">
              <div className="info-item">
                <div className="info-item-label">Environment Name</div>
                <div className="info-item-value">{environment.name}</div>
              </div>
              <div className="info-item">
                <div className="info-item-label">Status</div>
                <div className="info-item-value">
                  <span className={`status-badge ${environment.isRevoked ? 'status-revoked' : 'status-active'}`}>
                    {environment.isRevoked ? 'Revoked' : 'Active'}
                  </span>
                </div>
              </div>
              <div className="info-item">
                <div className="info-item-label">Created</div>
                <div className="info-item-value">
                  {new Date(environment.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </div>
              </div>
            </div>
          </div>

          <div className="info-card api-key-card">
            <div className="info-card-header">
              <h3>API Key</h3>
            </div>
            <div className="info-card-body">
              <div className="api-key-section">
                <div className="api-key-label">Your API Key</div>
                <div className="api-key-wrapper">
                  <code className="api-key-display-value">{environment.apiKey}</code>
                  <button
                    type="button"
                    className="btn-icon"
                    onClick={handleCopyApiKey}
                    title="Copy API key"
                    aria-label={copiedApiKey ? 'Copied' : 'Copy API key'}
                  >
                    {copiedApiKey ? (
                      <Check size={18} strokeWidth={2.5} aria-hidden />
                    ) : (
                      <Clipboard size={18} strokeWidth={2} aria-hidden />
                    )}
                  </button>
                </div>
                <p className="api-key-hint">
                  Use this API key to authenticate requests to the Feature Flags API
                </p>
                <button
                  type="button"
                  className="btn btn-warning btn-full"
                  onClick={() => setShowRegenerateConfirm(true)}
                  disabled={regenerating}
                >
                  <span className="icon-btn-content">
                    <RefreshCw size={18} strokeWidth={2} className={regenerating ? 'icon-spin' : ''} aria-hidden />
                    {regenerating ? 'Regenerating...' : 'Regenerate API Key'}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="flags-section">
          <div className="section-header">
            <h2>Feature Flags</h2>
            <button className="btn btn-primary" onClick={openCreateWizard}>
              + Create Flag
            </button>
          </div>
          {flags.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon" aria-hidden>
                <Flag strokeWidth={1.25} />
              </div>
              <h3>No flags yet</h3>
              <p>Create your first feature flag for this environment!</p>
              <button className="btn btn-primary" onClick={openCreateWizard}>
                Create Your First Flag
              </button>
            </div>
          ) : (
            <div className="flags-table-container">
              <table className="flags-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Key</th>
                    <th>Type</th>
                    <th>Status</th>
                    <th>Description</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {flags.map((flag) => {
                    return (
                      <tr key={flag.id}>
                        <td>
                          <span className="flag-name-link">
                            {flag.flagName}
                          </span>
                        </td>
                        <td>
                          <code className="flag-key">{flag.flagKey}</code>
                        </td>
                        <td>
                          <span className={`type-badge type-${flag.flagType?.toLowerCase()}`}>
                            {flag.flagType?.replace('_', ' ') || 'Unknown'}
                          </span>
                        </td>
                        <td>
                          <span className="status-badge status-active">
                            Active
                          </span>
                        </td>
                        <td>
                          <span className="flag-description">
                            {flag.description || 'No description'}
                          </span>
                        </td>
                        <td>
                          <div className="flag-actions">
                            <button
                              className="btn btn-sm btn-secondary"
                              onClick={() => openEditWizard(flag)}
                              title="Edit flag"
                            >
                              Edit
                            </button>
                            <button
                              className="btn btn-sm btn-danger"
                              onClick={() => handleDeleteFlagClick(flag.id)}
                              title="Delete flag"
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {wizardOpen && (
        <FlagWizardModal
          isOpen={wizardOpen}
          onClose={() => {
            setWizardOpen(false);
            setWizardMode('create');
            setWizardEditFlagId(null);
            setWizardInitialFlag(null);
          }}
          onSubmit={handleWizardSubmit}
          environmentId={environmentId}
          mode={wizardMode}
          initialFlag={wizardMode === 'edit' ? wizardInitialFlag : null}
        />
      )}

      <ConfirmationModal
        isOpen={showRegenerateConfirm}
        onClose={() => setShowRegenerateConfirm(false)}
        onConfirm={handleRegenerateApiKey}
        title="Regenerate API Key"
        message="Are you sure you want to regenerate the API key? The old key will no longer work and any applications using it will need to be updated."
        confirmText="Regenerate"
        cancelText="Cancel"
        variant="warning"
      />

      <ConfirmationModal
        isOpen={showDeleteFlagConfirm}
        onClose={() => {
          setShowDeleteFlagConfirm(false);
          setFlagToDelete(null);
        }}
        onConfirm={() => {
          if (flagToDelete) {
            handleDeleteFlag(flagToDelete);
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
 * Environment detail page with wizard provider wrapper
 */
const EnvironmentDetailWrapper = () => {
  return (
    <FlagWizardProvider>
      <EnvironmentDetailContent />
    </FlagWizardProvider>
  );
};

export const EnvironmentDetail = EnvironmentDetailWrapper;

