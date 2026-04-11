import { useFlagWizard } from '../../contexts/FlagWizardContext';
import './WizardSteps.css';

/**
 * Wizard Step 1: Basic Information
 */
export const WizardStep1 = () => {
  const { wizardState, updateWizardState, nextStep } = useFlagWizard();

  const handleKeyChange = (e) => {
    const inputValue = e.target.value;
    // Allow only lowercase letters, numbers, and hyphens
    let value = inputValue.toLowerCase();
    
    // Remove any characters that aren't letters, numbers, or hyphens
    // Escape hyphen to ensure it's treated as literal character
    value = value.replace(/[^a-z0-9\-]/g, '');
    
    // Replace multiple consecutive hyphens with a single hyphen
    value = value.replace(/-+/g, '-');
    
    // Only remove leading hyphens (allow trailing hyphens while typing)
    // Trailing hyphens will be cleaned up on blur or validation
    value = value.replace(/^-+/, '');
    
    updateWizardState({ flagKey: value });
  };
  
  const handleKeyBlur = (e) => {
    // Clean up trailing hyphens when user leaves the field
    let value = e.target.value;
    value = value.replace(/-+$/, '');
    updateWizardState({ flagKey: value });
  };

  const handleNameChange = (e) => {
    const value = e.target.value;
    updateWizardState({ flagName: value });
    // Auto-generate key from name if key is empty
    if (!wizardState.flagKey && value) {
      const generatedKey = value
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
      updateWizardState({ flagKey: generatedKey });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedDesc = (wizardState.flagDescription || '').trim();
    if (!wizardState.flagName || !trimmedDesc) {
      return;
    }
    let flagKey = wizardState.flagKey;
    if (!flagKey && wizardState.flagName) {
      flagKey = wizardState.flagName
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
    }
    if (!flagKey) {
      return;
    }
    updateWizardState({ flagKey, flagDescription: trimmedDesc });
    nextStep();
  };

  const isValid =
    wizardState.flagKey &&
    wizardState.flagName &&
    (wizardState.flagDescription || '').trim().length > 0;

  return (
    <form onSubmit={handleSubmit} className="wizard-step">
      <div className="form-group">
        <label htmlFor="flag-name" className="form-label">
          Flag Name <span className="required">*</span>
        </label>
        <input
          type="text"
          id="flag-name"
          className="form-input"
          value={wizardState.flagName}
          onChange={handleNameChange}
          placeholder="e.g., New Checkout Flow"
          required
          autoFocus
        />
        <small className="form-hint">A human-readable name for your feature flag</small>
      </div>

      <div className="form-group">
        <label htmlFor="flag-key" className="form-label">
          Flag Key <span className="required">*</span>
        </label>
        <input
          type="text"
          id="flag-key"
          className="form-input form-input-monospace"
          value={wizardState.flagKey}
          onChange={handleKeyChange}
          onBlur={handleKeyBlur}
          placeholder="e.g., new-checkout-flow"
          required
          pattern="[a-z0-9]+(-[a-z0-9]+)*"
        />
        <small className="form-hint">
          Auto-generated from name. Must be lowercase letters, numbers, and hyphens only.
        </small>
      </div>

      <div className="form-group">
        <label htmlFor="flag-description" className="form-label">
          Description <span className="required">*</span>
        </label>
        <textarea
          id="flag-description"
          className="form-textarea"
          value={wizardState.flagDescription}
          onChange={(e) => updateWizardState({ flagDescription: e.target.value })}
          placeholder="Describe what this feature flag does..."
          rows={4}
          required
        />
        <small className="form-hint">Required. Explain what this flag controls and when it should be used.</small>
      </div>

      <div className="wizard-actions">
        <button type="submit" className="btn btn-primary" disabled={!isValid}>
          Next: Flag Type Selection
        </button>
      </div>
    </form>
  );
};

