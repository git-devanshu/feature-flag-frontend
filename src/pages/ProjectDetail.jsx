import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate, useLocation } from 'react-router-dom';
import { projectService } from '../services/projectService';
import { environmentService } from '../services/environmentService';
import { ConfirmationModal } from '../components/ConfirmationModal';
import './ProjectDetail.css';

/**
 * ProjectDetail page component
 */
export const ProjectDetail = () => {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  // Get project data from navigation state if available
  const projectFromState = location.state?.project;
  const [project, setProject] = useState(projectFromState || null);
  const [environments, setEnvironments] = useState([]);
  const [loading, setLoading] = useState(!projectFromState); // Only show loading if we don't have project data
  const [error, setError] = useState('');
  const [deleting, setDeleting] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // If project data wasn't passed via state, fetch it
        if (!projectFromState) {
          setLoading(true);
          const projectData = await projectService.getProjectById(projectId);
          setProject(projectData);
        } else {
          setLoading(true);
        }
        
        // Always fetch environments
        const environmentsData = await environmentService.getEnvironmentsByProject(projectId);
        setEnvironments(environmentsData);
        setError('');
      } catch (err) {
        setError(err.response?.data?.message || err.message || 'Failed to load project data');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [projectId, projectFromState]);

  const handleDeleteProject = async () => {
    try {
      setDeleting(true);
      await projectService.deleteProject(projectId);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to delete project');
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner">Loading project...</div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="error-container">
        <div className="error-message">Project not found</div>
        <Link to="/" className="btn btn-primary">
          Back to Dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="project-detail">
      <div className="project-header">
        <div className="project-header-info">
          <h1>{project.name}</h1>
          <p className="project-description">{project.description || 'No description'}</p>
          <p className="project-meta-info">
            Created: {new Date(project.createdAt).toLocaleDateString()}
          </p>
        </div>
        <div className="project-actions">
          <button
            className="btn btn-danger"
            onClick={() => setShowDeleteConfirm(true)}
            disabled={deleting}
          >
            {deleting ? 'Deleting...' : 'Delete Project'}
          </button>
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="project-content">
        <div className="environments-section">
          <h2>Environments</h2>
          {environments.length === 0 ? (
            <div className="empty-state">
              <p>No environments available.</p>
            </div>
          ) : (
            <div className="environments-list">
              {environments.map((env) => (
                <Link
                  key={env.id}
                  to={`/projects/${projectId}/environments/${env.id}`}
                  state={{ environment: env, project }}
                  className="environment-card environment-card-link"
                >
                  <div className="environment-card-header">
                    <h3>{env.name}</h3>
                    <span className={`status-badge ${env.isRevoked ? 'status-revoked' : 'status-active'}`}>
                      {env.isRevoked ? 'Revoked' : 'Active'}
                    </span>
                  </div>
                  <div className="environment-card-meta">
                    <div className="environment-meta-item">
                      <span className="meta-label">Created:</span>
                      <span className="meta-value">{new Date(env.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      <ConfirmationModal
        isOpen={showDeleteConfirm}
        onClose={() => setShowDeleteConfirm(false)}
        onConfirm={handleDeleteProject}
        title="Delete Project"
        message="Are you sure you want to delete this project? This action cannot be undone and will delete all associated environments and flags."
        confirmText="Delete"
        cancelText="Cancel"
        variant="danger"
      />
    </div>
  );
};

