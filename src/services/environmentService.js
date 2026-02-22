import api from './api';

/**
 * Environment service
 */
export const environmentService = {
  /**
   * Get all environments for a project
   * @param {string} projectId
   * @returns {Promise<import('../types').Environment[]>}
   */
  async getEnvironmentsByProject(projectId) {
    const response = await api.get(`/environments/all/${projectId}`);
    return response.data;
  },

  /**
   * Get environment by ID
   * @param {string} environmentId
   * @returns {Promise<import('../types').Environment>}
   */
  async getEnvironmentById(environmentId) {
    const response = await api.get(`/environments/${environmentId}`);
    return response.data;
  },

  /**
   * Regenerate API key for an environment
   * @param {string} environmentId
   * @returns {Promise<import('../types').Environment>}
   */
  async regenerateApiKey(environmentId) {
    const response = await api.put(`/environments/${environmentId}`);
    return response.data;
  },
};

