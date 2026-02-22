import { useEffect, useState } from 'react';
import { useFlagWizard } from '../contexts/FlagWizardContext';
import './HeaderRuleBuilder.css';

/**
 * Header Rule Builder Component
 */
export const HeaderRuleBuilder = () => {
  const { wizardState, updateWizardState } = useFlagWizard();
  const [ruleName, setRuleName] = useState(wizardState.ruleConfig.header?.ruleName || '');
  const [expression, setExpression] = useState(
    typeof wizardState.ruleConfig.header?.headerConditions === 'string'
      ? wizardState.ruleConfig.header.headerConditions
      : ''
  );
  const [error, setError] = useState('');

  useEffect(() => {
    updateWizardState({
      ruleConfig: {
        ...wizardState.ruleConfig,
        header: {
          ruleName: ruleName.trim(),
          headerConditions: expression.trim(),
        },
      },
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ruleName, expression]);

  const handleExpressionChange = (value) => {
    setExpression(value);
    setError('');
  };

  const examples = [
    { label: 'User Agent', expression: "headers['User-Agent'].includes('Mobile')" },
    { label: 'API Version', expression: "headers['X-API-Version'] === 'v2'" },
    { label: 'Language', expression: "headers['Accept-Language'].includes('en')" },
  ];

  return (
    <div className="header-rule-builder">
      <div className="builder-header">
        <h4>HTTP Header-Based Targeting</h4>
        <p className="builder-description">
          Target requests based on HTTP headers. No user context required.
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
          onChange={(e) => setRuleName(e.target.value)}
          placeholder="e.g., Mobile headers"
        />
      </div>

      <div className="expression-editor">
        <label htmlFor="header-expression" className="form-label">
          Header Expression <span className="required">*</span>
        </label>
        <textarea
          id="header-expression"
          className={`expression-input ${error ? 'error' : ''}`}
          value={expression}
          onChange={(e) => handleExpressionChange(e.target.value)}
          placeholder="e.g., headers['User-Agent'].includes('Mobile') && headers['X-API-Version'] === 'v2'"
          rows={6}
          spellCheck={false}
        />
        {error && <div className="expression-error">{error}</div>}
      </div>

      <div className="expression-tools">
        <div className="tool-section">
          <h5>Examples</h5>
          <div className="examples-list">
            {examples.map((example, index) => (
              <div key={index} className="example-item">
                <div className="example-label">{example.label}:</div>
                <button
                  type="button"
                  className="example-btn"
                  onClick={() => handleExpressionChange(example.expression)}
                >
                  <code>{example.expression}</code>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};


