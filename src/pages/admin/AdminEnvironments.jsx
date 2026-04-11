import { useEffect, useState } from 'react';
import { adminService } from '../../services/adminService';
import './AdminPages.css';

export const AdminEnvironments = () => {
  const [environments, setEnvironments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionId, setActionId] = useState(null);

  const loadEnvironments = async () => {
    try {
      setLoading(true);
      const data = await adminService.getEnvironmentList();
      setEnvironments(Array.isArray(data) ? data : []);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to load environments');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEnvironments();
  }, []);

  const handleRevoke = async (environmentId) => {
    try {
      setActionId(environmentId);
      await adminService.revokeApiKey(environmentId);
      await loadEnvironments();
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to revoke API key');
    } finally {
      setActionId(null);
    }
  };

  const handleRestore = async (environmentId) => {
    try {
      setActionId(environmentId);
      await adminService.restoreApiKey(environmentId);
      await loadEnvironments();
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to restore API key');
    } finally {
      setActionId(null);
    }
  };

  if (loading) {
    return <div className="admin-loading">Loading environments…</div>;
  }

  return (
    <div className="admin-page">
      <h2 className="admin-page-title">Environments</h2>

      {error && (
        <div className="admin-error-banner">
          <span>{error}</span>
          <button type="button" className="admin-error-close" onClick={() => setError('')} aria-label="Dismiss">
            ×
          </button>
        </div>
      )}

      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Project ID</th>
              <th>API key</th>
              <th>Key status</th>
              <th>Created</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {environments.length === 0 ? (
              <tr>
                <td colSpan={6} className="admin-muted">
                  No environments found.
                </td>
              </tr>
            ) : (
              environments.map((env) => (
                <tr key={env.id}>
                  <td>{env.name}</td>
                  <td>
                    <code>{env.projectId}</code>
                  </td>
                  <td>
                    <code>{env.apiKey || '—'}</code>
                  </td>
                  <td>
                    <span className={`admin-badge ${env.isRevoked ? 'admin-badge-warn' : 'admin-badge-ok'}`}>
                      {env.isRevoked ? 'Revoked' : 'Active'}
                    </span>
                  </td>
                  <td>{env.createdAt ? new Date(env.createdAt).toLocaleString() : '—'}</td>
                  <td>
                    <div className="admin-actions">
                      {!env.isRevoked ? (
                        <button
                          type="button"
                          className="admin-btn admin-btn-danger"
                          disabled={actionId === env.id}
                          onClick={() => handleRevoke(env.id)}
                        >
                          {actionId === env.id ? '…' : 'Revoke key'}
                        </button>
                      ) : (
                        <button
                          type="button"
                          className="admin-btn admin-btn-success"
                          disabled={actionId === env.id}
                          onClick={() => handleRestore(env.id)}
                        >
                          {actionId === env.id ? '…' : 'Restore key'}
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
