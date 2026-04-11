import { useState } from 'react';
import { Info } from 'lucide-react';
import { Modal } from './Modal';
import './EnvironmentModal.css';

/**
 * Environment creation modal component
 */
export const EnvironmentModal = ({ isOpen, onClose, onSubmit, loading = false }) => {
  const [name, setName] = useState('');
  const [key, setKey] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  // Auto-generate key from name when name changes
  const handleNameChange = (e) => {
    const newName = e.target.value;
    setName(newName);
    if (newName) {
      const generatedKey = newName
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
      setKey(generatedKey);
    } else {
      setKey('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('Environment name is required');
      return;
    }

    if (!key.trim()) {
      setError('Environment key is required');
      return;
    }

    try {
      await onSubmit({
        name: name.trim(),
        key: key.trim(),
        description: description.trim(),
      });
      // Reset form on success
      setName('');
      setKey('');
      setDescription('');
      onClose();
    } catch (err) {
      setError(err.message || 'Failed to create environment');
    }
  };

  const handleClose = () => {
    if (!loading) {
      setName('');
      setKey('');
      setDescription('');
      setError('');
      onClose();
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Create New Environment" size="medium">
      <form onSubmit={handleSubmit} className="environment-modal-form">
        {error && <div className="environment-modal-error">{error}</div>}

        <div className="form-group">
          <label htmlFor="environment-name" className="form-label">
            Environment Name <span className="required">*</span>
          </label>
          <input
            type="text"
            id="environment-name"
            className="form-input"
            value={name}
            onChange={handleNameChange}
            placeholder="e.g., Production, Staging, Development"
            required
            disabled={loading}
            autoFocus
          />
          <small className="form-hint">
            Common names: Production, Staging, Development, Beta
          </small>
        </div>

        <div className="form-group">
          <label htmlFor="environment-key" className="form-label">
            Environment Key <span className="required">*</span>
          </label>
          <input
            type="text"
            id="environment-key"
            className="form-input form-input-monospace"
            value={key}
            onChange={(e) => setKey(e.target.value)}
            placeholder="e.g., prod, staging, dev"
            required
            disabled={loading}
            pattern="[a-z0-9-]+"
          />
          <small className="form-hint">
            Auto-generated from name. Must be lowercase letters, numbers, and hyphens only.
          </small>
        </div>

        <div className="form-group">
          <label htmlFor="environment-description" className="form-label">
            Description
          </label>
          <textarea
            id="environment-description"
            className="form-textarea"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe this environment..."
            rows={3}
            disabled={loading}
          />
        </div>

        <div className="environment-info">
          <div className="info-box environment-info-row">
            <Info size={18} strokeWidth={2} aria-hidden />
            <p className="info-box-text">
              <strong>Note:</strong> An API key will be automatically generated for this environment after
              creation. You can use it to integrate feature flags into your application.
            </p>
          </div>
        </div>

        <div className="environment-modal-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleClose}
            disabled={loading}
          >
            Cancel
          </button>
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Creating...' : 'Create Environment'}
          </button>
        </div>
      </form>
    </Modal>
  );
};

