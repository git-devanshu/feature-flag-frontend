import { useEffect, useState } from 'react';
import { FolderOpen } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { projectService } from '../services/projectService';
import { useAuth } from '../hooks/useAuth';
import { ProjectModal } from '../components/ProjectModal';
import './Dashboard.css';

/**
 * Dashboard page component
 */
export const Dashboard = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [creating, setCreating] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setLoading(true);
        const data = await projectService.getAllProjects();
        setProjects(data);
        setError('');
      } catch (err) {
        setError(err.response?.data?.message || err.message || 'Failed to load projects');
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  const handleCreateProject = async (data) => {
    setCreating(true);
    try {
      const newProject = await projectService.createProject(data);
      setProjects([...projects, newProject]);
      setError('');
      // Navigate to the new project
      navigate('/dashboard');
    } catch (err) {
      throw new Error(err.response?.data?.message || err.message || 'Failed to create project');
    } finally {
      setCreating(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner">Loading dashboard...</div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div>
          <h1>Welcome back, {user?.name}!</h1>
          <p className="dashboard-subtitle">
            Manage your feature flags and projects from here.
          </p>
        </div>
        <button className="btn btn-primary" onClick={() => setModalOpen(true)}>
          + Create Project
        </button>
      </div>

      {error && (
        <div className="error-message">
          {error}
          <button onClick={() => setError('')} className="error-close">×</button>
        </div>
      )}

      <div className="dashboard-stats">
        <div className="stat-card">
          <div className="stat-value">{projects.length}</div>
          <div className="stat-label">Total Projects</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">-</div>
          <div className="stat-label">Feature Flags</div>
        </div>
      </div>

      <div className="dashboard-section">
        <h2 className="dashboard-section-title">All Projects</h2>
        <div className="projects-grid">
          {projects.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon" aria-hidden>
                <FolderOpen strokeWidth={1.25} />
              </div>
              <h3>No projects yet</h3>
              <p>Create your first project to get started with feature flags!</p>
              <button className="btn btn-primary" onClick={() => setModalOpen(true)}>
                Create Your First Project
              </button>
            </div>
          ) : (
            projects.map((project) => (
              <Link
                key={project.id}
                to={`/projects/${project.id}`}
                state={{ project }}
                className="project-card"
              >
                <div className="project-card-header">
                  <h3>{project.name}</h3>
                  <span className="project-card-badge">Project</span>
                </div>
                <p className="project-card-description">
                  {project.description || 'No description'}
                </p>
                <div className="project-meta">
                  <span>Created {new Date(project.createdAt).toLocaleDateString()}</span>
                </div>
              </Link>
            ))
          )}
        </div>
      </div>

      <ProjectModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleCreateProject}
        loading={creating}
      />
    </div>
  );
};

