import { Modal } from './Modal';
import { useFlagWizard } from '../contexts/FlagWizardContext';
import { WizardStep1 } from './wizard/WizardStep1';
import { WizardStep2 } from './wizard/WizardStep2';
import { WizardStep3 } from './wizard/WizardStep3';
import { WizardStep4 } from './wizard/WizardStep4';
import './FlagWizardModal.css';

/**
 * Flag creation wizard modal component
 */
export const FlagWizardModal = ({ isOpen, onClose, onSubmit, environmentId }) => {
  const { wizardState, resetWizard } = useFlagWizard();

  const handleClose = () => {
    resetWizard();
    onClose();
  };

  const handleSubmit = async (envId, flagData) => {
    await onSubmit(envId, flagData);
    resetWizard();
  };

  const getStepTitle = () => {
    switch (wizardState.step) {
      case 1:
        return 'Step 1: Basic Information';
      case 2:
        return 'Step 2: Flag Type Selection';
      case 3:
        return 'Step 3: Rule Configuration';
      case 4:
        return 'Step 4: Review & Create';
      default:
        return 'Create Feature Flag';
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title={getStepTitle()} size="large">
      <div className="wizard-container">
        <div className="wizard-progress">
          {[1, 2, 3, 4].map((step) => (
            <div key={step} className="wizard-progress-item">
              <div
                className={`wizard-progress-step ${
                  step < wizardState.step
                    ? 'completed'
                    : step === wizardState.step
                    ? 'active'
                    : 'inactive'
                }`}
              >
                {step < wizardState.step ? '✓' : step}
              </div>
              {step < 4 && (
                <div
                  className={`wizard-progress-line ${
                    step < wizardState.step ? 'completed' : ''
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        <div className="wizard-content">
          {wizardState.step === 1 && <WizardStep1 />}
          {wizardState.step === 2 && <WizardStep2 />}
          {wizardState.step === 3 && wizardState.flagType && <WizardStep3 />}
          {wizardState.step === 4 && (
            <WizardStep4 onSubmit={handleSubmit} environmentId={environmentId} />
          )}
        </div>
      </div>
    </Modal>
  );
};

