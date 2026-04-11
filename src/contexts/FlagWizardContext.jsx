/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useState } from 'react';

export const FlagWizardContext = createContext(null);

const createInitialWizardState = () => ({
  step: 1,
  flagKey: '',
  flagName: '',
  flagDescription: '',
  flagType: null,
  ruleConfig: {
    percentage: {
      ruleName: '',
      distributionGroups: {},
    },
    manual: {
      ruleName: '',
      userValues: {},
    },
    attribute: {
      ruleName: '',
      expression: '',
    },
    ip: {
      ruleName: '',
      ipRange: '',
      returnValue: false,
    },
    header: {
      ruleName: '',
      headerConditions: '',
    },
  },
});

const emptyRuleConfig = () => ({
  percentage: { ruleName: '', distributionGroups: {} },
  manual: { ruleName: '', userValues: {} },
  attribute: { ruleName: '', expression: '' },
  ip: { ruleName: '', ipRange: '', returnValue: false },
  header: { ruleName: '', headerConditions: '' },
});

/**
 * Map API flag.flagRules into wizard ruleConfig for the given flagType.
 * @param {string} flagType
 * @param {object} rules
 */
const buildRuleConfigFromFlagRules = (flagType, rules) => {
  const base = emptyRuleConfig();
  const safeRules =
    rules != null && typeof rules === 'object' && !Array.isArray(rules) ? rules : {};
  if (!flagType) {
    return base;
  }
  switch (flagType) {
    case 'PERCENTAGE':
      base.percentage = {
        ruleName: safeRules.ruleName ?? '',
        distributionGroups: { ...(safeRules.distributionGroups || {}) },
      };
      break;
    case 'MANUAL_USERS':
      base.manual = {
        ruleName: safeRules.ruleName ?? '',
        userValues: { ...(safeRules.userValues || {}) },
      };
      break;
    case 'ATTRIBUTE':
      base.attribute = {
        ruleName: safeRules.ruleName ?? '',
        expression: safeRules.expression ?? '',
      };
      break;
    case 'IP_BASED':
      base.ip = {
        ruleName: safeRules.ruleName ?? '',
        ipRange: safeRules.ipRange ?? '',
        returnValue: !!safeRules.returnValue,
      };
      break;
    case 'HEADER_BASED': {
      const hc = safeRules.headerConditions;
      const headerStr =
        typeof hc === 'string'
          ? hc
          : hc != null && typeof hc === 'object'
            ? JSON.stringify(hc)
            : '';
      base.header = {
        ruleName: safeRules.ruleName ?? '',
        headerConditions: headerStr,
      };
      break;
    }
    default:
      break;
  }
  return base;
};

/**
 * Normalize a flag from GET /flags/{environmentId} (or similar) into wizard fields.
 * Supports common alternate API property names.
 */
const CANONICAL_FLAG_TYPES = new Set([
  'PERCENTAGE',
  'MANUAL_USERS',
  'ATTRIBUTE',
  'IP_BASED',
  'HEADER_BASED',
]);

const normalizeFlagType = (raw) => {
  if (raw == null || raw === '') return null;
  const s = String(raw).trim();
  const upper = s.toUpperCase().replace(/-/g, '_');
  if (CANONICAL_FLAG_TYPES.has(upper)) return upper;
  const compact = upper.replace(/\s+/g, '_');
  if (CANONICAL_FLAG_TYPES.has(compact)) return compact;
  return s;
};

const normalizeFlagRecord = (flag) => {
  if (!flag) return null;
  const flagKey = flag.flagKey ?? flag.key ?? '';
  const flagName = flag.flagName ?? flag.name ?? '';
  const description =
    flag.description != null
      ? String(flag.description)
      : flag.desc != null
        ? String(flag.desc)
        : '';
  const flagType = normalizeFlagType(flag.flagType ?? flag.type);
  const rawRules =
    flag.flagRules ?? flag.flag_rules ?? flag.rules ?? null;
  const rules =
    rawRules != null && typeof rawRules === 'object' && !Array.isArray(rawRules) ? rawRules : {};
  return { flagKey, flagName, description, flagType, rules };
};

/**
 * Flag Wizard Provider component
 */
export const FlagWizardProvider = ({ children }) => {
  const [wizardState, setWizardState] = useState(() => createInitialWizardState());

  const updateWizardState = (updates) => {
    setWizardState((prev) => ({
      ...prev,
      ...updates,
    }));
  };

  const nextStep = () => {
    setWizardState((prev) => {
      const maxStep = 4; // 4 steps: basic info, flag type, rule config, review
      return {
        ...prev,
        step: Math.min(prev.step + 1, maxStep),
      };
    });
  };

  const previousStep = () => {
    setWizardState((prev) => ({
      ...prev,
      step: Math.max(prev.step - 1, 1),
    }));
  };

  const goToStep = (step) => {
    setWizardState((prev) => ({
      ...prev,
      step: Math.max(1, Math.min(step, 4)),
    }));
  };

  const resetWizard = useCallback(() => {
    setWizardState(createInitialWizardState());
  }, []);

  const loadWizardFromFlag = useCallback((flag) => {
    const n = normalizeFlagRecord(flag);
    if (!n) return;
    setWizardState({
      step: 1,
      flagKey: n.flagKey,
      flagName: n.flagName,
      flagDescription: n.description,
      flagType: n.flagType,
      ruleConfig: buildRuleConfigFromFlagRules(n.flagType, n.rules),
    });
  }, []);

  const value = {
    wizardState,
    updateWizardState,
    nextStep,
    previousStep,
    goToStep,
    resetWizard,
    loadWizardFromFlag,
  };

  return <FlagWizardContext.Provider value={value}>{children}</FlagWizardContext.Provider>;
};

/**
 * useFlagWizard hook
 */
export const useFlagWizard = () => {
  const context = useContext(FlagWizardContext);
  if (!context) {
    throw new Error('useFlagWizard must be used within a FlagWizardProvider');
  }
  return context;
};
