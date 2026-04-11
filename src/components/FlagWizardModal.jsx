import { useLayoutEffect } from 'react';
import { Check } from 'lucide-react';
import { Modal } from './Modal';
import { useFlagWizard } from '../contexts/FlagWizardContext';
import { WizardStep1 } from './wizard/WizardStep1';
import { WizardStep2 } from './wizard/WizardStep2';
import { WizardStep3 } from './wizard/WizardStep3';
import { WizardStep4 } from './wizard/WizardStep4';
import './FlagWizardModal.css';

/**
 * @param {'create' | 'edit'} [props.mode]
 * @param {import('../types').Flag | null} [props.initialFlag] Flag from API when mode is 'edit'
 */
export const FlagWizardModal = ({
  isOpen,
  onClose,
  onSubmit,
  environmentId,
  mode = 'create',
  initialFlag = null,
}) => {
  const { wizardState, resetWizard, loadWizardFromFlag } = useFlagWizard();

  useLayoutEffect(() => {
    if (!isOpen) return;
    if (mode === 'edit') {
      if (!initialFlag) return;
      loadWizardFromFlag(initialFlag);
    } else {
      resetWizard();
    }
  }, [isOpen, mode, initialFlag, loadWizardFromFlag, resetWizard]);

  const handleClose = () => {
    resetWizard();
    onClose();
  };

  const handleSubmit = async (envId, flagData) => {
    await onSubmit(envId, flagData);
    resetWizard();
  };

  const isEditMode = mode === 'edit';

  const getStepTitle = () => {
    switch (wizardState.step) {
      case 1:
        return 'Step 1: Basic Information';
      case 2:
        return 'Step 2: Flag Type Selection';
      case 3:
        return 'Step 3: Rule Configuration';
      case 4:
        return isEditMode ? 'Step 4: Review & Save' : 'Step 4: Review & Create';
      default:
        return isEditMode ? 'Edit Feature Flag' : 'Create Feature Flag';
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
                {step < wizardState.step ? <Check strokeWidth={2.5} aria-hidden /> : step}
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
            <WizardStep4
              onSubmit={handleSubmit}
              environmentId={environmentId}
              isEditMode={isEditMode}
            />
          )}
        </div>
      </div>
    </Modal>
  );
};

