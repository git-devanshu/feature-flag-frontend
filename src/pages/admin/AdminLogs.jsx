import { useState } from 'react';
import { adminService, buildAdminLogParams } from '../../services/adminService';
import { ConfirmationModal } from '../../components/ConfirmationModal';
import { Modal } from '../../components/Modal';
import './AdminPages.css';

const emptyFilters = () => ({
  environmentId: '',
  flagId: '',
  ipAddress: '',
  statusCode: '',
  start: '',
  end: '',
});

function formatUserContextJson(userContext) {
  if (userContext == null) {
    return '';
  }
  if (typeof userContext === 'string') {
    try {
      return JSON.stringify(JSON.parse(userContext), null, 2);
    } catch {
      return userContext;
    }
  }
  try {
    return JSON.stringify(userContext, null, 2);
  } catch {
    return String(userContext);
  }
}

export const AdminLogs = () => {
  const [filters, setFilters] = useState(emptyFilters);
  const [logs, setLogs] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [contextOpen, setContextOpen] = useState(false);
  const [contextRow, setContextRow] = useState(null);

  const logRows = Array.isArray(logs) ? logs : [];
  const invalidShape = logs !== null && !Array.isArray(logs);

  const updateFilter = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleFetch = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await adminService.getLogs(filters);
      setLogs(data);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to fetch logs');
      setLogs(null);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteConfirm = async () => {
    try {
      setLoading(true);
      setError('');
      await adminService.deleteLogs(filters);
      setLogs(null);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to delete logs');
    } finally {
      setLoading(false);
    }
  };

  const openContext = (row) => {
    setContextRow(row);
    setContextOpen(true);
  };

  const closeContext = () => {
    setContextOpen(false);
    setContextRow(null);
  };

  const paramSummary = () => {
    const p = buildAdminLogParams(filters);
    const keys = Object.keys(p);
    if (keys.length === 0) return 'all logs (no filters).';
    return `logs matching: ${keys.map((k) => `${k}=${p[k]}`).join(', ')}.`;
  };

  const hasContext = (row) => row?.userContext != null && row.userContext !== '';

  return (
    <div className="admin-page">
      <h2 className="admin-page-title">Evaluation logs</h2>

      {error && (
        <div className="admin-error-banner">
          <span>{error}</span>
          <button type="button" className="admin-error-close" onClick={() => setError('')} aria-label="Dismiss">
            ×
          </button>
        </div>
      )}

      <div className="admin-form-grid">
        <div className="admin-field">
          <label htmlFor="log-env">Environment ID</label>
          <input
            id="log-env"
            type="text"
            value={filters.environmentId}
            onChange={(e) => updateFilter('environmentId', e.target.value)}
            placeholder="Optional"
            autoComplete="off"
          />
        </div>
        <div className="admin-field">
          <label htmlFor="log-flag">Flag ID</label>
          <input
            id="log-flag"
            type="text"
            value={filters.flagId}
            onChange={(e) => updateFilter('flagId', e.target.value)}
            placeholder="Optional"
            autoComplete="off"
          />
        </div>
        <div className="admin-field">
          <label htmlFor="log-ip">IP address</label>
          <input
            id="log-ip"
            type="text"
            value={filters.ipAddress}
            onChange={(e) => updateFilter('ipAddress', e.target.value)}
            placeholder="Optional"
            autoComplete="off"
          />
        </div>
        <div className="admin-field">
          <label htmlFor="log-status">Status code</label>
          <input
            id="log-status"
            type="text"
            inputMode="numeric"
            value={filters.statusCode}
            onChange={(e) => updateFilter('statusCode', e.target.value)}
            placeholder="Optional"
            autoComplete="off"
          />
        </div>
        <div className="admin-field">
          <label htmlFor="log-start">Start (datetime)</label>
          <input
            id="log-start"
            type="datetime-local"
            value={filters.start}
            onChange={(e) => updateFilter('start', e.target.value)}
          />
        </div>
        <div className="admin-field">
          <label htmlFor="log-end">End (datetime)</label>
          <input
            id="log-end"
            type="datetime-local"
            value={filters.end}
            onChange={(e) => updateFilter('end', e.target.value)}
          />
        </div>
      </div>

      <div className="admin-toolbar">
        <button type="button" className="admin-btn admin-btn-primary" onClick={handleFetch} disabled={loading}>
          {loading ? 'Loading…' : 'Fetch logs'}
        </button>
        <button type="button" className="admin-btn admin-btn-danger" onClick={() => setDeleteOpen(true)} disabled={loading}>
          Delete logs (filtered)
        </button>
        <button type="button" className="admin-btn admin-btn-secondary" onClick={() => setFilters(emptyFilters())} disabled={loading}>
          Clear filters
        </button>
      </div>

      <div className="admin-table-wrap">
        <table className="admin-table admin-logs-table">
          <thead>
            <tr>
              <th>Log ID</th>
              <th>Environment ID</th>
              <th>Flag ID</th>
              <th>API key</th>
              <th>Endpoint</th>
              <th>IP address</th>
              <th>Response time</th>
              <th>Status code</th>
              <th>Created at</th>
              <th>Context</th>
            </tr>
          </thead>
          <tbody>
            {invalidShape ? (
              <tr>
                <td colSpan={10} className="admin-muted">
                  The response was not a JSON array of log rows, so it cannot be shown in this table.
                </td>
              </tr>
            ) : logs === null ? (
              <tr>
                <td colSpan={10} className="admin-muted">
                  Fetch logs to see results.
                </td>
              </tr>
            ) : logRows.length === 0 ? (
              <tr>
                <td colSpan={10} className="admin-muted">
                  No log entries returned.
                </td>
              </tr>
            ) : (
              logRows.map((row) => (
                <tr key={row.id ?? `${row.environmentId}-${row.createdAt}-${row.flagId}`}>
                  <td>
                    <code className="admin-log-id">{row.id ?? '—'}</code>
                  </td>
                  <td>
                    <code>{row.environmentId ?? '—'}</code>
                  </td>
                  <td>
                    <code>{row.flagId ?? '—'}</code>
                  </td>
                  <td className="admin-cell-mono admin-cell-clip" title={row.apiKey}>
                    {row.apiKey ?? '—'}
                  </td>
                  <td className="admin-cell-clip" title={row.endpoint}>
                    {row.endpoint ?? '—'}
                  </td>
                  <td>{row.ipAddress ?? '—'}</td>
                  <td>{row.responseTime != null ? row.responseTime : '—'}</td>
                  <td>{row.statusCode != null ? row.statusCode : '—'}</td>
                  <td>{row.createdAt ? new Date(row.createdAt).toLocaleString() : '—'}</td>
                  <td>
                    {hasContext(row) ? (
                      <button type="button" className="admin-btn admin-btn-secondary admin-btn-compact" onClick={() => openContext(row)}>
                        Show context
                      </button>
                    ) : (
                      <span className="admin-muted">—</span>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <Modal isOpen={contextOpen} onClose={closeContext} title="User context" size="large">
        <pre className="admin-context-json">{formatUserContextJson(contextRow?.userContext)}</pre>
      </Modal>

      <ConfirmationModal
        isOpen={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        onConfirm={handleDeleteConfirm}
        title="Delete logs"
        message={`This will delete ${paramSummary()} This cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        variant="danger"
      />
    </div>
  );
};
