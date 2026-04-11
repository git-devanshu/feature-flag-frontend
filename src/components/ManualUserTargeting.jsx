import { useEffect, useState } from 'react';
import { Check, Clipboard, X } from 'lucide-react';
import { useFlagWizard } from '../contexts/FlagWizardContext';
import './ManualUserTargeting.css';

/**
 * Manual User Targeting Component
 * Produces userValues: { userId/email: boolean }
 */
export const ManualUserTargeting = () => {
  const { wizardState, updateWizardState } = useFlagWizard();
  const [ruleName, setRuleName] = useState(wizardState.ruleConfig.manual?.ruleName || '');
  const [input, setInput] = useState(
    Object.keys(wizardState.ruleConfig.manual?.userValues || {}).join('\n') || ''
  );
  const [userValues, setUserValues] = useState(wizardState.ruleConfig.manual?.userValues || {});
  const [validationResults, setValidationResults] = useState({ valid: [], invalid: [] });

  const users = Object.keys(userValues);
  const userCount = users.length;

  useEffect(() => {
    validateUsers(input, userValues);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [input]);

  useEffect(() => {
    // Keep wizard state in sync when ruleName or userValues change
    updateWizardState({
      ruleConfig: {
        ...wizardState.ruleConfig,
        manual: {
          ruleName: ruleName.trim(),
          userValues,
        },
      },
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ruleName, userValues]);

  const validateUsers = (text, currentValues) => {
    if (!text.trim()) {
      setValidationResults({ valid: [], invalid: [] });
      setUserValues({});
      return;
    }

    const lines = text
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    const valid = [];
    const invalid = [];

    lines.forEach((line) => {
      const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(line);
      const isUserId = /^[a-zA-Z0-9_-]+$/.test(line);
      if (isEmail || isUserId) {
        valid.push(line);
      } else {
        invalid.push(line);
      }
    });

    setValidationResults({ valid, invalid });

    const newUserValues = valid.reduce((acc, user) => {
      acc[user] = currentValues[user] ?? true;
      return acc;
    }, {});

    setUserValues(newUserValues);
  };

  const handleRuleNameChange = (value) => {
    setRuleName(value);
  };

  const handleInputChange = (e) => setInput(e.target.value);

  const handleBulkPaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setInput(text);
    } catch (err) {
      console.error('Failed to read clipboard:', err);
    }
  };

  const clearInput = () => {
    setInput('');
    setValidationResults({ valid: [], invalid: [] });
    setUserValues({});
  };

  const handleUserReturnChange = (user, value) => {
    setUserValues((prev) => ({
      ...prev,
      [user]: value === true,
    }));
  };

  return (
    <div className="manual-user-targeting">
      <div className="builder-header">
        <h4>Manual User Targeting</h4>
        <p className="builder-description">
          Allowlist specific users by ID or email. Each listed user receives the flag.
        </p>
      </div>

      <div className="form-group">
        <label className="form-label">
          Rule Name <span className="required">*</span>
        </label>
        <input
          type="text"
          className="form-input"
          value={ruleName}
          onChange={(e) => handleRuleNameChange(e.target.value)}
          placeholder="e.g., VIP allowlist"
        />
      </div>

      <div className="targeting-stats">
        <div className="stat-item">
          <span className="stat-label">Valid Users:</span>
          <span className="stat-value stat-success">{userCount}</span>
        </div>
        {validationResults.invalid.length > 0 && (
          <div className="stat-item">
            <span className="stat-label">Invalid Entries:</span>
            <span className="stat-value stat-error">
              {validationResults.invalid.length}
            </span>
          </div>
        )}
      </div>

      <div className="form-group">
        <label className="form-label">Return Value per User</label>
        <small className="form-hint">Allow or block each user individually below.</small>
      </div>

      <div className="input-container">
        <div className="input-header">
          <label htmlFor="target-users" className="form-label">
            User IDs or Emails <span className="required">*</span>
          </label>
          <div className="input-actions">
            <button type="button" className="btn btn-secondary btn-sm" onClick={handleBulkPaste}>
              <span className="paste-btn-inner">
                <Clipboard strokeWidth={2} aria-hidden />
                Paste from Clipboard
              </span>
            </button>
            <button type="button" className="btn btn-secondary btn-sm" onClick={clearInput}>
              Clear
            </button>
          </div>
        </div>
        <textarea
          id="target-users"
          className={`user-input ${validationResults.invalid.length ? 'error' : ''}`}
          value={input}
          onChange={handleInputChange}
          placeholder="Enter user IDs or emails, one per line"
          rows={10}
          spellCheck={false}
        />
        <small className="form-hint">
          Enter one user ID or email per line. Valid formats: alphanumeric IDs with dashes/underscores or emails.
        </small>
      </div>

      {validationResults.valid.length > 0 && (
        <div className="users-preview">
          <h5>Valid Users ({userCount})</h5>
          <div className="users-list">
            {validationResults.valid.slice(0, 20).map((user, index) => (
              <div key={index} className="user-item user-valid">
                <span className="user-icon" aria-hidden>
                  <Check strokeWidth={2.5} />
                </span>
                <code className="user-value">{user}</code>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={!!userValues[user]}
                    onChange={e => handleUserReturnChange(user, e.target.checked ? true : false)}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
            ))}
            {validationResults.valid.length > 20 && (
              <div className="user-more">
                + {validationResults.valid.length - 20} more users
              </div>
            )}
          </div>
        </div>
      )}

      {validationResults.invalid.length > 0 && (
        <div className="users-preview">
          <h5>Invalid Entries ({validationResults.invalid.length})</h5>
          <div className="users-list">
            {validationResults.invalid.map((user, index) => (
              <div key={index} className="user-item user-invalid">
                <span className="user-icon" aria-hidden>
                  <X strokeWidth={2.5} />
                </span>
                <code className="user-value">{user}</code>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};


