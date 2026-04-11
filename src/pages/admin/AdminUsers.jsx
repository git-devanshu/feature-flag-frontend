import { useEffect, useState } from 'react';
import { adminService } from '../../services/adminService';
import './AdminPages.css';

export const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionId, setActionId] = useState(null);

  const loadUsers = async () => {
    try {
      setLoading(true);
      const data = await adminService.getUserList();
      setUsers(Array.isArray(data) ? data : []);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleBlock = async (userId) => {
    try {
      setActionId(userId);
      await adminService.blockUser(userId);
      await loadUsers();
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to block user');
    } finally {
      setActionId(null);
    }
  };

  const handleUnblock = async (userId) => {
    try {
      setActionId(userId);
      await adminService.unblockUser(userId);
      await loadUsers();
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to unblock user');
    } finally {
      setActionId(null);
    }
  };

  if (loading) {
    return <div className="admin-loading">Loading users…</div>;
  }

  return (
    <div className="admin-page">
      <h2 className="admin-page-title">Users</h2>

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
              <th>Email</th>
              <th>Created</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.length === 0 ? (
              <tr>
                <td colSpan={5} className="admin-muted">
                  No users found.
                </td>
              </tr>
            ) : (
              users.map((u) => (
                <tr key={u.id}>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>{u.createdAt ? new Date(u.createdAt).toLocaleString() : '—'}</td>
                  <td>
                    <span className={`admin-badge ${u.isActive ? 'admin-badge-ok' : 'admin-badge-warn'}`}>
                      {u.isActive ? 'Active' : 'Blocked'}
                    </span>
                  </td>
                  <td>
                    <div className="admin-actions">
                      {u.isActive ? (
                        <button
                          type="button"
                          className="admin-btn admin-btn-danger"
                          disabled={actionId === u.id}
                          onClick={() => handleBlock(u.id)}
                        >
                          {actionId === u.id ? '…' : 'Block'}
                        </button>
                      ) : (
                        <button
                          type="button"
                          className="admin-btn admin-btn-success"
                          disabled={actionId === u.id}
                          onClick={() => handleUnblock(u.id)}
                        >
                          {actionId === u.id ? '…' : 'Unblock'}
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
