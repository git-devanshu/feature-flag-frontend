/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from 'react';

export const FlagWizardContext = createContext(null);

/**
 * Flag Wizard Provider component
 */
export const FlagWizardProvider = ({ children }) => {
  const [wizardState, setWizardState] = useState({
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

  const resetWizard = () => {
    setWizardState({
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
  };

  const value = {
    wizardState,
    updateWizardState,
    nextStep,
    previousStep,
    goToStep,
    resetWizard,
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
