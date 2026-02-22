/**
 * Mock data for development mode
 */

// Mock projects
export const mockProjects = [
  {
    id: '1',
    name: 'E-Commerce Platform',
    description: 'Main e-commerce application with shopping cart and checkout features',
    ownerId: '1',
    createdAt: new Date('2024-01-15').toISOString(),
    updatedAt: new Date('2024-01-20').toISOString(),
  },
  {
    id: '2',
    name: 'Mobile App',
    description: 'React Native mobile application for iOS and Android',
    ownerId: '1',
    createdAt: new Date('2024-02-01').toISOString(),
    updatedAt: new Date('2024-02-10').toISOString(),
  },
  {
    id: '3',
    name: 'Admin Dashboard',
    description: 'Internal admin dashboard for managing users and content',
    ownerId: '1',
    createdAt: new Date('2024-02-15').toISOString(),
    updatedAt: new Date('2024-02-20').toISOString(),
  },
];

// Helper function to generate API key
const generateApiKey = () => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let key = 'ff_';
  for (let i = 0; i < 32; i++) {
    key += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return key;
};

// Mock environments - Always 2 environments: DEV and PROD
export const mockEnvironments = {
  '1': [
    {
      id: 'env-1-1',
      projectId: '1',
      name: 'DEV',
      key: 'dev',
      apiKey: generateApiKey(),
      description: 'Development environment',
      isRevoked: false,
      createdAt: new Date('2024-01-15').toISOString(),
      updatedAt: new Date('2024-01-15').toISOString(),
    },
    {
      id: 'env-1-2',
      projectId: '1',
      name: 'PROD',
      key: 'prod',
      apiKey: generateApiKey(),
      description: 'Production environment',
      isRevoked: false,
      createdAt: new Date('2024-01-15').toISOString(),
      updatedAt: new Date('2024-01-15').toISOString(),
    },
  ],
  '2': [
    {
      id: 'env-2-1',
      projectId: '2',
      name: 'DEV',
      key: 'dev',
      apiKey: generateApiKey(),
      description: 'Development environment',
      isRevoked: false,
      createdAt: new Date('2024-02-01').toISOString(),
      updatedAt: new Date('2024-02-01').toISOString(),
    },
    {
      id: 'env-2-2',
      projectId: '2',
      name: 'PROD',
      key: 'prod',
      apiKey: generateApiKey(),
      description: 'Production environment',
      isRevoked: false,
      createdAt: new Date('2024-02-01').toISOString(),
      updatedAt: new Date('2024-02-01').toISOString(),
    },
  ],
  '3': [
    {
      id: 'env-3-1',
      projectId: '3',
      name: 'DEV',
      key: 'dev',
      apiKey: generateApiKey(),
      description: 'Development environment',
      isRevoked: false,
      createdAt: new Date('2024-02-15').toISOString(),
      updatedAt: new Date('2024-02-15').toISOString(),
    },
    {
      id: 'env-3-2',
      projectId: '3',
      name: 'PROD',
      key: 'prod',
      apiKey: generateApiKey(),
      description: 'Production environment',
      isRevoked: false,
      createdAt: new Date('2024-02-15').toISOString(),
      updatedAt: new Date('2024-02-15').toISOString(),
    },
  ],
};

// Mock flags
export const mockFlags = {
  '1': [
    {
      id: 'flag-1-1',
      projectId: '1',
      name: 'New Checkout Flow',
      key: 'new-checkout-flow',
      description: 'Enable the new checkout flow with improved UX',
      type: 'boolean',
      enabled: true,
      environments: {
        'env-1-1': {
          enabled: true,
          rules: [],
        },
        'env-1-2': {
          enabled: true,
          rules: [],
        },
      },
      createdAt: new Date('2024-01-18').toISOString(),
      updatedAt: new Date('2024-01-20').toISOString(),
    },
    {
      id: 'flag-1-2',
      projectId: '1',
      name: 'Payment Method Selection',
      key: 'payment-method-selection',
      description: 'Allow users to select payment methods',
      type: 'boolean',
      enabled: true,
      environments: {
        'env-1-1': {
          enabled: false,
          rules: [],
        },
        'env-1-2': {
          enabled: true,
          rules: [],
        },
      },
      createdAt: new Date('2024-01-19').toISOString(),
      updatedAt: new Date('2024-01-19').toISOString(),
    },
    {
      id: 'flag-1-3',
      projectId: '1',
      name: 'Product Recommendations',
      key: 'product-recommendations',
      description: 'Show personalized product recommendations',
      type: 'multivariate',
      enabled: false,
      environments: {
        'env-1-1': {
          enabled: false,
          rules: [],
        },
        'env-1-2': {
          enabled: true,
          rules: [],
        },
      },
      createdAt: new Date('2024-01-20').toISOString(),
      updatedAt: new Date('2024-01-20').toISOString(),
    },
  ],
  '2': [
    {
      id: 'flag-2-1',
      projectId: '2',
      name: 'Dark Mode',
      key: 'dark-mode',
      description: 'Enable dark mode theme',
      type: 'boolean',
      enabled: true,
      environments: {
        'env-2-1': {
          enabled: true,
          rules: [],
        },
        'env-2-2': {
          enabled: true,
          rules: [],
        },
      },
      createdAt: new Date('2024-02-05').toISOString(),
      updatedAt: new Date('2024-02-05').toISOString(),
    },
    {
      id: 'flag-2-2',
      projectId: '2',
      name: 'Push Notifications',
      key: 'push-notifications',
      description: 'Enable push notifications for mobile app',
      type: 'boolean',
      enabled: false,
      environments: {
        'env-2-1': {
          enabled: false,
          rules: [],
        },
        'env-2-2': {
          enabled: true,
          rules: [],
        },
      },
      createdAt: new Date('2024-02-08').toISOString(),
      updatedAt: new Date('2024-02-08').toISOString(),
    },
  ],
  '3': [
    {
      id: 'flag-3-1',
      projectId: '3',
      name: 'User Management',
      key: 'user-management',
      description: 'Enable user management features',
      type: 'boolean',
      enabled: true,
      environments: {
        'env-3-1': {
          enabled: true,
          rules: [],
        },
      },
      createdAt: new Date('2024-02-16').toISOString(),
      updatedAt: new Date('2024-02-16').toISOString(),
    },
  ],
};

// Check if we're in development mode
export const isDevMode = () => {
  return import.meta.env.VITE_DEV_MODE === 'true' || true; // Default to true for now
};

// Simulate API delay
export const delay = (ms = 500) => new Promise((resolve) => setTimeout(resolve, ms));

