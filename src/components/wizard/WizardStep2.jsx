import { useFlagWizard } from '../../contexts/FlagWizardContext';
import './WizardSteps.css';

/**
 * Wizard Step 2: Flag Type Selection
 */
export const WizardStep2 = () => {
  const { wizardState, updateWizardState, nextStep, previousStep } = useFlagWizard();

  const flagTypes = [
    {
      value: 'PERCENTAGE',
      label: 'Percentage',
      description: 'Distribute users across groups by percentage',
      icon: '📊',
    },
    {
      value: 'MANUAL_USERS',
      label: 'Manual Users',
      description: 'Manually specify target users',
      icon: '✋',
    },
    {
      value: 'ATTRIBUTE',
      label: 'Attribute',
      description: 'Target users based on user attributes',
      icon: '👤',
    },
    {
      value: 'IP_BASED',
      label: 'IP Based',
      description: 'Target based on IP address ranges',
      icon: '🌐',
    },
    {
      value: 'HEADER_BASED',
      label: 'Header Based',
      description: 'Target based on HTTP headers',
      icon: '📋',
    },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!wizardState.flagType) {
      return;
    }
    nextStep();
  };

  return (
    <form onSubmit={handleSubmit} className="wizard-step">
      <div className="form-group">
        <label className="form-label">Select Flag Type</label>
        <div className="rule-type-grid">
          {flagTypes.map((type) => (
            <label
              key={type.value}
              className={`rule-type-option ${
                wizardState.flagType === type.value ? 'selected' : ''
              }`}
            >
              <input
                type="radio"
                name="flag-type"
                value={type.value}
                checked={wizardState.flagType === type.value}
                onChange={(e) => updateWizardState({ flagType: e.target.value })}
              />
              <div className="rule-type-content">
                <div className="rule-type-icon">{type.icon}</div>
                <div className="rule-type-label">{type.label}</div>
                <div className="rule-type-description">{type.description}</div>
              </div>
            </label>
          ))}
        </div>
      </div>

      <div className="wizard-actions">
        <button type="button" className="btn btn-secondary" onClick={previousStep}>
          Back
        </button>
        <button
          type="submit"
          className="btn btn-primary"
          disabled={!wizardState.flagType}
        >
          Next: Rule Configuration
        </button>
      </div>
    </form>
  );
};

