/**
 * User type definition
 */
export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'user' | 'viewer' | 'SYSTEM_ADMIN';
  createdAt: string;
  updatedAt: string;
}

/** Row from GET /admin/user-list */
export interface AdminUserRow {
  id: string;
  email: string;
  name: string;
  createdAt: string;
  isActive: boolean;
}

/** Row from GET /admin/environment-list */
export interface AdminEnvironmentRow {
  id: string;
  projectId: string;
  name: string;
  apiKey: string;
  isRevoked: boolean;
  createdAt: string;
}

/**
 * Project type definition
 */
export interface Project {
  id: string;
  name: string;
  description: string;
  createdById: string;
  createdAt: string;
  updatedAt?: string;
}

/**
 * Environment type definition
 */
export interface Environment {
  id: string;
  projectId: string;
  name: string;
  apiKey: string;
  isRevoked: boolean;
  createdAt: string;
}

/**
 * Rule condition type
 */
export interface RuleCondition {
  field: string;
  operator: 'equals' | 'contains' | 'startsWith' | 'endsWith' | 'greaterThan' | 'lessThan' | 'in' | 'notIn';
  value: string | number | string[] | number[];
}

/**
 * Rule type definition
 */
export interface Rule {
  id: string;
  flagId: string;
  environmentId: string;
  name: string;
  description?: string;
  conditions: RuleCondition[];
  enabled: boolean;
  percentage?: number;
  targetUsers?: string[];
  createdAt: string;
  updatedAt: string;
}

/**
 * Flag type enum
 */
export type FlagType = 'PERCENTAGE' | 'MANUAL_USERS' | 'ATTRIBUTE' | 'IP_BASED' | 'HEADER_BASED';

/**
 * Rule Response type (from backend)
 */
export interface RuleResponse {
  ruleName?: string;
  distributionGroups?: { [groupName: string]: number };
  userValues?: { [userId: string]: boolean };
  expression?: string;
  ipRange?: string;
  returnValue?: boolean;
  headerConditions?: any;
}

/**
 * Feature Flag type definition (from backend)
 */
export interface Flag {
  id: string;
  environmentId: string;
  flagKey: string;
  flagName: string;
  description?: string;
  flagType: FlagType;
  createdById: string;
  createdAt: string;
  flagRules?: RuleResponse;
}

/**
 * Percentage rule group type
 */
export interface PercentageGroup {
  id: string;
  name: string;
  percentage: number;
  returnValue: string | number | boolean;
}

/**
 * Flag creation wizard state type
 */
export interface FlagWizardState {
  step: number;
  flagKey: string;
  flagName: string;
  flagDescription: string;
  flagType: FlagType | null;
  ruleConfig: {
    percentage?: {
      ruleName: string;
      distributionGroups: { [groupName: string]: number };
    };
    manual?: {
      ruleName: string;
      userValues: { [userId: string]: boolean };
    };
    attribute?: {
      ruleName: string;
      expression: string;
    };
    ip?: {
      ruleName: string;
      ipRange: string;
      returnValue: boolean;
    };
    header?: {
      ruleName: string;
      headerConditions: any;
    };
  };
}

/**
 * Authentication response type
 */
export interface AuthResponse {
  token: string;
  user: User;
}

/**
 * Login credentials type
 */
export interface LoginCredentials {
  email: string;
  password: string;
}

/**
 * Register data type
 */
export interface RegisterData {
  email: string;
  password: string;
  name: string;
}

/**
 * API Error response type
 */
export interface ApiError {
  message: string;
  errors?: Record<string, string[]>;
}

