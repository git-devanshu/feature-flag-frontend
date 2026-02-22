import api from './api';

/**
 * Authentication service
 */
export const authService = {
  /**
   * Login user
   * @param {import('../types').LoginCredentials} credentials
   * @returns {Promise<{name: string, token: string, role: string}>}
   */
  async login(credentials) {
    const response = await api.post('/auth/login', credentials);
    return response.data;
  },

  /**
   * Register new user
   * @param {import('../types').RegisterData} data
   * @returns {Promise<{message: string, timestamp: string}>}
   */
  async register(data) {
    const response = await api.post('/auth/register', data);
    return response.data;
  },

  /**
   * Logout user
   */
  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },
};

