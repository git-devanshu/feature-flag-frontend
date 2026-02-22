import api from './api';

/**
 * Rule service
 */
export const ruleService = {
  /**
   * Get all rules for a flag
   * @param {string} flagId
   * @param {string} environmentId
   * @returns {Promise<import('../types').Rule[]>}
   */
  async getRulesByFlag(flagId, environmentId) {
    const response = await api.get(`/flags/${flagId}/environments/${environmentId}/rules`);
    return response.data;
  },

  /**
   * Get rule by ID
   * @param {string} ruleId
   * @returns {Promise<import('../types').Rule>}
   */
  async getRuleById(ruleId) {
    const response = await api.get(`/rules/${ruleId}`);
    return response.data;
  },

  /**
   * Create new rule
   * @param {string} flagId
   * @param {string} environmentId
   * @param {Omit<import('../types').Rule, 'id' | 'flagId' | 'environmentId' | 'createdAt' | 'updatedAt'>} data
   * @returns {Promise<import('../types').Rule>}
   */
  async createRule(flagId, environmentId, data) {
    const response = await api.post(`/flags/${flagId}/environments/${environmentId}/rules`, data);
    return response.data;
  },

  /**
   * Update rule
   * @param {string} ruleId
   * @param {Partial<import('../types').Rule>} data
   * @returns {Promise<import('../types').Rule>}
   */
  async updateRule(ruleId, data) {
    const response = await api.put(`/rules/${ruleId}`, data);
    return response.data;
  },

  /**
   * Delete rule
   * @param {string} ruleId
   * @returns {Promise<void>}
   */
  async deleteRule(ruleId) {
    await api.delete(`/rules/${ruleId}`);
  },
};

