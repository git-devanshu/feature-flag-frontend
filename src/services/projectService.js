import api from './api';

/**
 * Project service
 */
export const projectService = {
  /**
   * Get all projects
   * @returns {Promise<import('../types').Project[]>}
   */
  async getAllProjects() {
    const response = await api.get('/projects');
    return response.data;
  },

  /**
   * Get project by ID
   * @param {string} projectId
   * @returns {Promise<import('../types').Project>}
   */
  async getProjectById(projectId) {
    const response = await api.get(`/projects/${projectId}`);
    return response.data;
  },

  /**
   * Create new project
   * @param {{name: string, description: string}} data
   * @returns {Promise<import('../types').Project>}
   */
  async createProject(data) {
    const response = await api.post('/projects', data);
    return response.data;
  },

  /**
   * Update project
   * @param {string} projectId
   * @param {{name: string, description: string}} data
   * @returns {Promise<import('../types').Project>}
   */
  async updateProject(projectId, data) {
    const response = await api.put(`/projects/${projectId}`, data);
    return response.data;
  },

  /**
   * Delete project
   * @param {string} projectId
   * @returns {Promise<{message: string, timestamp: string}>}
   */
  async deleteProject(projectId) {
    const response = await api.delete(`/projects/${projectId}`);
    return response.data;
  },
};

