import { useFlagWizard } from '../../contexts/FlagWizardContext';
import { PercentageRuleBuilder } from '../PercentageRuleBuilder';
import { AttributeRuleBuilder } from '../AttributeRuleBuilder';
import { ManualUserTargeting } from '../ManualUserTargeting';
import { HeaderRuleBuilder } from '../HeaderRuleBuilder';
import { IPRuleBuilder } from '../IPRuleBuilder';
import './WizardSteps.css';

/**
 * Wizard Step 3: Rule Configuration
 */
export const WizardStep3 = () => {
  const { wizardState, nextStep, previousStep } = useFlagWizard();

  const renderRuleConfig = () => {
    switch (wizardState.flagType) {
      case 'PERCENTAGE':
        return <PercentageRuleBuilder />;
      case 'ATTRIBUTE':
        return <AttributeRuleBuilder />;
      case 'MANUAL_USERS':
        return <ManualUserTargeting />;
      case 'HEADER_BASED':
        return <HeaderRuleBuilder />;
      case 'IP_BASED':
        return <IPRuleBuilder />;
      default:
        return (
          <div className="no-rule-selected">
            <p>Please select a flag type in the previous step</p>
          </div>
        );
    }
  };

  const canProceed = () => {
    if (!wizardState.flagType) return false;

    switch (wizardState.flagType) {
      case 'PERCENTAGE':
        const groups = wizardState.ruleConfig.percentage?.distributionGroups || {};
        const total = Object.values(groups).reduce((sum, p) => sum + p, 0);
        return wizardState.ruleConfig.percentage?.ruleName && Object.keys(groups).length >= 2 && total === 100;
      case 'ATTRIBUTE':
        return wizardState.ruleConfig.attribute?.ruleName && !!wizardState.ruleConfig.attribute?.expression?.trim();
      case 'MANUAL_USERS':
        return wizardState.ruleConfig.manual?.ruleName && Object.keys(wizardState.ruleConfig.manual?.userValues || {}).length > 0;
      case 'HEADER_BASED':
        return wizardState.ruleConfig.header?.ruleName && Object.keys(wizardState.ruleConfig.header?.headerConditions || {}).length > 0;
      case 'IP_BASED':
        return wizardState.ruleConfig.ip?.ruleName && !!wizardState.ruleConfig.ip?.ipRange?.trim();
      default:
        return false;
    }
  };

  return (
    <div className="wizard-step">
      <div className="rule-config-container">{renderRuleConfig()}</div>

      <div className="wizard-actions">
        <button type="button" className="btn btn-secondary" onClick={previousStep}>
          Back
        </button>
        <button
          type="button"
          className="btn btn-primary"
          onClick={nextStep}
          disabled={!canProceed()}
        >
          Next: Review & Create
        </button>
      </div>
    </div>
  );
};

