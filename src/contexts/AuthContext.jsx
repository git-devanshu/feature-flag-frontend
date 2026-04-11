/* eslint-disable react-refresh/only-export-components */
import { createContext, useState, useEffect } from 'react';
import { authService } from '../services/authService';
import { SYSTEM_ADMIN } from '../constants/roles';

export const AuthContext = createContext(null);

/**
 * AuthProvider component
 */
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Load user from localStorage on mount
  useEffect(() => {
    const initAuth = () => {
      const token = localStorage.getItem('token');
      const storedUser = localStorage.getItem('user');

      if (token && storedUser) {
        try {
          const userData = JSON.parse(storedUser);
          setUser(userData);
          setIsAuthenticated(true);
        } catch {
          // Invalid user data, clear storage
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          setUser(null);
          setIsAuthenticated(false);
        }
      } else {
        // No token, clear any stale user data
        localStorage.removeItem('user');
        setUser(null);
        setIsAuthenticated(false);
      }
      setLoading(false);
    };

    initAuth();
  }, []);

  /**
   * Login function
   * @param {import('../types').LoginCredentials} credentials
   */
  const login = async (credentials) => {
    try {
      const response = await authService.login(credentials);
      // Response format: {name, token, role}
      const { name, token, role } = response;
      
      // Store token
      localStorage.setItem('token', token);
      
      // Create user object from response
      const userData = {
        name,
        role,
        email: credentials.email, // We have email from credentials
      };
      
      localStorage.setItem('user', JSON.stringify(userData));
      setUser(userData);
      setIsAuthenticated(true);
      return { success: true, role };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || error.message || 'Login failed',
      };
    }
  };

  /**
   * Register function
   * @param {import('../types').RegisterData} data
   */
  const register = async (data) => {
    try {
      // Register endpoint returns {message, timestamp}
      await authService.register(data);
      
      // After successful registration, automatically login
      const loginResult = await login({ email: data.email, password: data.password });
      
      if (loginResult.success) {
        return { success: true, role: loginResult.role };
      } else {
        return {
          success: false,
          error: 'Registration successful, but login failed. Please try logging in.',
        };
      }
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || error.message || 'Registration failed',
      };
    }
  };

  /**
   * Logout function
   */
  const logout = () => {
    authService.logout();
    setUser(null);
    setIsAuthenticated(false);
  };

  const isSystemAdmin = user?.role === SYSTEM_ADMIN;

  const value = {
    user,
    loading,
    isAuthenticated,
    isSystemAdmin,
    login,
    register,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
