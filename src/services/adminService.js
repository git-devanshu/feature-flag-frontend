import api from './api';
import { formatDatetimeLocalForApi } from '../utils/adminLogParams';

/**
 * Build optional query params for admin logs (GET/DELETE).
 * @param {{
 *   environmentId?: string,
 *   flagId?: string,
 *   ipAddress?: string,
 *   statusCode?: string,
 *   start?: string,
 *   end?: string,
 * }} filters
 */
export function buildAdminLogParams(filters) {
  const params = {};
  const { environmentId, flagId, ipAddress, statusCode, start, end } = filters || {};
  if (environmentId?.trim()) params.environmentId = environmentId.trim();
  if (flagId?.trim()) params.flagId = flagId.trim();
  if (ipAddress?.trim()) params.ipAddress = ipAddress.trim();
  if (statusCode != null && String(statusCode).trim() !== '') {
    params.statusCode = String(statusCode).trim();
  }
  const startFmt = formatDatetimeLocalForApi(start);
  if (startFmt) params.start = startFmt;
  const endFmt = formatDatetimeLocalForApi(end);
  if (endFmt) params.end = endFmt;
  return params;
}

/**
 * Admin API service
 */
export const adminService = {
  async getUserList() {
    const response = await api.get('/admin/user-list');
    return response.data;
  },

  async blockUser(userId) {
    await api.get(`/admin/block-user/${userId}`);
  },

  async unblockUser(userId) {
    await api.get(`/admin/unblock-user/${userId}`);
  },

  async getEnvironmentList() {
    const response = await api.get('/admin/environment-list');
    return response.data;
  },

  async revokeApiKey(environmentId) {
    await api.get(`/admin/revoke-api-key/${environmentId}`);
  },

  async restoreApiKey(environmentId) {
    await api.get(`/admin/restore-api-key/${environmentId}`);
  },

  async getLogs(filters) {
    const params = buildAdminLogParams(filters);
    const response = await api.get('/admin/logs', { params });
    return response.data;
  },

  async deleteLogs(filters) {
    const params = buildAdminLogParams(filters);
    await api.delete('/admin/logs', { params });
  },
};
