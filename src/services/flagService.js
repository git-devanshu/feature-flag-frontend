import api from './api';

/**
 * Flag service
 */
export const flagService = {
  /**
   * Get all flags for an environment
   * @param {string} environmentId
   * @returns {Promise<import('../types').Flag[]>}
   */
  async getFlagsByEnvironment(environmentId) {
    const response = await api.get(`/flags/${environmentId}`);
    return response.data;
  },

  /**
   * Get flag by ID
   * @param {string} flagId
   * @returns {Promise<import('../types').Flag>}
   */
  async getFlagById(flagId) {
    const response = await api.get(`/flags/${flagId}`);
    return response.data;
  },

  /**
   * Create new flag
   * @param {string} environmentId
   * @param {object} data - {flagKey, flagName, description, flagType, flagRules}
   * @returns {Promise<{message: string, timestamp: string}>}
   */
  async createFlag(environmentId, data) {
    const response = await api.post('/flags', {
      environmentId,
      ...data,
    });
    return response.data;
  },

  /**
   * Update flag
   * @param {string} flagId
   * @param {object} data - {environmentId, flagKey, flagName, description, flagType, flagRules}
   * @returns {Promise<{message: string, timestamp: string}>}
   */
  async updateFlag(flagId, data) {
    const response = await api.put(`/flags/${flagId}`, data);
    return response.data;
  },

  /**
   * Delete flag
   * @param {string} flagId
   * @returns {Promise<{message: string, timestamp: string}>}
   */
  async deleteFlag(flagId) {
    const response = await api.delete(`/flags/${flagId}`);
    return response.data;
  },
};

