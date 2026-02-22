import { useState } from 'react';
import { Modal } from './Modal';
import './ProjectModal.css';

/**
 * Project creation modal component
 */
export const ProjectModal = ({ isOpen, onClose, onSubmit, loading = false }) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('Project name is required');
      return;
    }

    try {
      await onSubmit({ name: name.trim(), description: description.trim() });
      // Reset form on success
      setName('');
      setDescription('');
      onClose();
    } catch (err) {
      setError(err.message || 'Failed to create project');
    }
  };

  const handleClose = () => {
    if (!loading) {
      setName('');
      setDescription('');
      setError('');
      onClose();
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Create New Project" size="medium">
      <form onSubmit={handleSubmit} className="project-modal-form">
        {error && <div className="project-modal-error">{error}</div>}

        <div className="form-group">
          <label htmlFor="project-name" className="form-label">
            Project Name <span className="required">*</span>
          </label>
          <input
            type="text"
            id="project-name"
            className="form-input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., E-Commerce Platform"
            required
            disabled={loading}
            autoFocus
          />
        </div>

        <div className="form-group">
          <label htmlFor="project-description" className="form-label">
            Description
          </label>
          <textarea
            id="project-description"
            className="form-textarea"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe your project..."
            rows={4}
            disabled={loading}
          />
        </div>

        <div className="project-modal-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleClose}
            disabled={loading}
          >
            Cancel
          </button>
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Creating...' : 'Create Project'}
          </button>
        </div>
      </form>
    </Modal>
  );
};

