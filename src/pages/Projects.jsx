import { useEffect, useState } from 'react';
import { FolderOpen } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { projectService } from '../services/projectService';
import { ProjectModal } from '../components/ProjectModal';
import { ConfirmationModal } from '../components/ConfirmationModal';
import './Projects.css';

/**
 * Projects page component
 */
export const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [creating, setCreating] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [projectToDelete, setProjectToDelete] = useState(null);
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
      navigate(`/projects/${newProject.id}`, { state: { project: newProject } });
    } catch (err) {
      throw new Error(err.response?.data?.message || err.message || 'Failed to create project');
    } finally {
      setCreating(false);
    }
  };

  const handleDelete = async (projectId) => {
    try {
      await projectService.deleteProject(projectId);
      setProjects(projects.filter((p) => p.id !== projectId));
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to delete project');
    }
  };

  const handleDeleteClick = (projectId, e) => {
    e.preventDefault();
    e.stopPropagation();
    setProjectToDelete(projectId);
    setShowDeleteConfirm(true);
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner">Loading projects...</div>
      </div>
    );
  }

  return (
    <div className="projects-page">
      <div className="page-header">
        <h1>Projects</h1>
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
            <div key={project.id} className="project-card">
              <Link 
                to={`/projects/${project.id}`} 
                state={{ project }}
                className="project-card-link"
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
              <div className="project-actions">
                <button
                  className="btn btn-danger btn-sm"
                  onClick={(e) => handleDeleteClick(project.id, e)}
                  title="Delete project"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <ProjectModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleCreateProject}
        loading={creating}
      />

      <ConfirmationModal
        isOpen={showDeleteConfirm}
        onClose={() => {
          setShowDeleteConfirm(false);
          setProjectToDelete(null);
        }}
        onConfirm={() => {
          if (projectToDelete) {
            handleDelete(projectToDelete);
            setProjectToDelete(null);
          }
        }}
        title="Delete Project"
        message="Are you sure you want to delete this project? This action cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
        variant="danger"
      />
    </div>
  );
};

