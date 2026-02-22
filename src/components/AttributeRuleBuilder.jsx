import { useState, useEffect } from 'react';
import { useFlagWizard } from '../contexts/FlagWizardContext';
import './AttributeRuleBuilder.css';

/**
 * Attribute Rule Builder Component
 */
export const AttributeRuleBuilder = () => {
  const { wizardState, updateWizardState } = useFlagWizard();
  const [ruleName, setRuleName] = useState(wizardState.ruleConfig.attribute?.ruleName || '');
  const [expression, setExpression] = useState(wizardState.ruleConfig.attribute?.expression || '');
  const [error, setError] = useState('');

  useEffect(() => {
    updateWizardState({
      ruleConfig: {
        ...wizardState.ruleConfig,
        attribute: {
          ruleName: ruleName.trim(),
          expression: expression.trim(),
        },
      },
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ruleName, expression]);

  const handleExpressionChange = (value) => {
    setExpression(value);
    if (value.trim()) {
      setError('');
    } else {
      setError('');
    }
  };

  const insertSnippet = (snippet) => {
    const textarea = document.getElementById('attribute-expression');
    if (textarea) {
      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      const newExpression = expression.substring(0, start) + snippet + expression.substring(end);
      setExpression(newExpression);
      setTimeout(() => {
        textarea.focus();
        textarea.setSelectionRange(start + snippet.length, start + snippet.length);
      }, 0);
    }
  };

  const examples = [
    { label: 'Country', expression: "user.country == 'US'" },
    { label: 'Tier', expression: "user.subscription_tier == 'premium'" },
    { label: 'Device', expression: "user.device.type == 'mobile'" },
    { label: 'Role', expression: "user.role == 'admin'" },
  ];

  return (
    <div className="attribute-rule-builder">
      <div className="builder-header">
        <h4>Attribute-Based Targeting</h4>
        <p className="builder-description">
          Target users based on their attributes using boolean expressions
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
          placeholder="e.g., US premium users"
        />
      </div>

      <div className="expression-editor">
        <label htmlFor="attribute-expression" className="form-label">
          Expression <span className="required">*</span>
        </label>
        <textarea
          id="attribute-expression"
          className={`expression-input ${error ? 'error' : ''}`}
          value={expression}
          onChange={(e) => handleExpressionChange(e.target.value)}
          placeholder="e.g., user.country == 'US' && user.subscription_tier == 'premium'"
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


