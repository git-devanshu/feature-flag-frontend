import { useFlagWizard } from '../../contexts/FlagWizardContext';
import { useState } from 'react';
import './WizardSteps.css';

/**
 * Wizard Step 4: Review & Create (or save when editing)
 */
export const WizardStep4 = ({ onSubmit, environmentId, isEditMode = false }) => {
  const { wizardState, previousStep } = useFlagWizard();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const buildFlagRules = () => {
    switch (wizardState.flagType) {
      case 'PERCENTAGE':
        return {
          ruleName: wizardState.ruleConfig.percentage.ruleName,
          distributionGroups: wizardState.ruleConfig.percentage.distributionGroups,
        };
      case 'MANUAL_USERS':
        return {
          ruleName: wizardState.ruleConfig.manual.ruleName,
          userValues: wizardState.ruleConfig.manual.userValues,
        };
      case 'ATTRIBUTE':
        return {
          ruleName: wizardState.ruleConfig.attribute.ruleName,
          expression: wizardState.ruleConfig.attribute.expression,
        };
      case 'IP_BASED':
        return {
          ruleName: wizardState.ruleConfig.ip.ruleName,
          ipRange: wizardState.ruleConfig.ip.ipRange,
          returnValue: wizardState.ruleConfig.ip.returnValue,
        };
      case 'HEADER_BASED':
        return {
          ruleName: wizardState.ruleConfig.header.ruleName,
          headerConditions: wizardState.ruleConfig.header.headerConditions,
        };
      default:
        return {};
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError('');

    const trimmedDescription = (wizardState.flagDescription || '').trim();
    if (!trimmedDescription) {
      setError('Description is required. Go back to step 1 to add a description.');
      setLoading(false);
      return;
    }

    try {
      // Build flag data according to API structure
      const flagData = {
        flagKey: wizardState.flagKey,
        flagName: wizardState.flagName,
        description: trimmedDescription,
        flagType: wizardState.flagType,
        flagRules: buildFlagRules(),
      };

      await onSubmit(environmentId, flagData);
    } catch (err) {
      setError(err.message || (isEditMode ? 'Failed to update flag' : 'Failed to create flag'));
    } finally {
      setLoading(false);
    }
  };

  const getRuleSummary = () => {
    if (!wizardState.flagType) return 'No rule configured';

    switch (wizardState.flagType) {
      case 'PERCENTAGE':
        const groups = wizardState.ruleConfig.percentage?.distributionGroups || {};
        return `${Object.keys(groups).length} group(s) with percentage distribution`;
      case 'ATTRIBUTE':
        return `Attribute rule: ${wizardState.ruleConfig.attribute?.expression || 'Not configured'}`;
      case 'MANUAL_USERS':
        const users = wizardState.ruleConfig.manual?.userValues || {};
        return `Manual targeting: ${Object.keys(users).length} user(s)`;
      case 'HEADER_BASED':
        return `Header rule: ${JSON.stringify(wizardState.ruleConfig.header?.headerConditions || {})}`;
      case 'IP_BASED':
        return `IP matching: ${wizardState.ruleConfig.ip?.ipRange || 'Not configured'}`;
      default:
        return 'Not configured';
    }
  };

  return (
    <div className="wizard-step">
      <div className="review-section">
        <h3>{isEditMode ? 'Review changes' : 'Review Your Feature Flag'}</h3>

        <div className="review-card">
          <div className="review-item">
            <label>Flag Name:</label>
            <span>{wizardState.flagName}</span>
          </div>
          <div className="review-item">
            <label>Flag Key:</label>
            <code>{wizardState.flagKey}</code>
          </div>
          <div className="review-item">
            <label>Description:</label>
            <span>{(wizardState.flagDescription || '').trim()}</span>
          </div>
          <div className="review-item">
            <label>Flag Type:</label>
            <span className={`type-badge type-${wizardState.flagType?.toLowerCase()}`}>
              {wizardState.flagType?.replace('_', ' ') || 'None'}
            </span>
          </div>
          <div className="review-item">
            <label>Rule Configuration:</label>
            <span className="rule-summary">{getRuleSummary()}</span>
          </div>
        </div>

        {error && (
          <div className="error-message">
            {error}
            <button onClick={() => setError('')} className="error-close">
              ×
            </button>
          </div>
        )}
      </div>

      <div className="wizard-actions">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={previousStep}
          disabled={loading}
        >
          Back
        </button>
        <button
          type="button"
          className="btn btn-primary"
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading ? (isEditMode ? 'Saving...' : 'Creating...') : isEditMode ? 'Save changes' : 'Create Flag'}
        </button>
      </div>
    </div>
  );
};

