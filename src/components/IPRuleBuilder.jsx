import { useEffect, useState } from 'react';
import { AlertTriangle } from 'lucide-react';
import { useFlagWizard } from '../contexts/FlagWizardContext';
import './IPRuleBuilder.css';

/**
 * IP Rule Builder Component
 */
export const IPRuleBuilder = () => {
  const { wizardState, updateWizardState } = useFlagWizard();
  const [ruleName, setRuleName] = useState(wizardState.ruleConfig.ip?.ruleName || '');
  const [ipRange, setIpRange] = useState(wizardState.ruleConfig.ip?.ipRange || '');
  const [returnValue, setReturnValue] = useState(
    wizardState.ruleConfig.ip?.returnValue ?? true
  );
  const [error, setError] = useState('');

  useEffect(() => {
    updateWizardState({
      ruleConfig: {
        ...wizardState.ruleConfig,
        ip: {
          ruleName: ruleName.trim(),
          ipRange: ipRange.trim(),
          returnValue,
        },
      },
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ruleName, ipRange, returnValue]);

  const validateIP = (ip) => {
    const ipv4Regex = /^(\d{1,3}\.){3}\d{1,3}$/;
    if (ipv4Regex.test(ip)) {
      const parts = ip.split('.');
      return parts.every((part) => {
        const num = parseInt(part, 10);
        return num >= 0 && num <= 255;
      });
    }
    const cidrRegex = /^(\d{1,3}\.){3}\d{1,3}\/(\d{1,2})$/;
    if (cidrRegex.test(ip)) {
      const [ipPart, prefixPart] = ip.split('/');
      const prefix = parseInt(prefixPart, 10);
      if (prefix < 0 || prefix > 32) return false;
      const parts = ipPart.split('.');
      return parts.every((part) => {
        const num = parseInt(part, 10);
        return num >= 0 && num <= 255;
      });
    }
    return false;
  };

  const handleIpChange = (value) => {
    setIpRange(value);
    if (value.trim() && !validateIP(value.trim())) {
      setError('Enter a valid IP or CIDR range (e.g., 192.168.1.0/24)');
    } else {
      setError('');
    }
  };

  const examples = [
    '192.168.1.100',
    '192.168.1.0/24',
    '10.0.0.0/8',
    '172.16.0.0/12',
  ];

  return (
    <div className="ip-rule-builder">
      <div className="builder-header">
        <h4>IP Address-Based Targeting</h4>
        <p className="builder-description">
          Target requests based on IP addresses or IP ranges using CIDR notation.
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
          placeholder="e.g., Allow office IPs"
        />
      </div>

      <div className="form-group">
        <label className="form-label">
          IP Address or CIDR Range <span className="required">*</span>
        </label>
        <input
          type="text"
          className={`form-input ${error ? 'error' : ''}`}
          value={ipRange}
          onChange={(e) => handleIpChange(e.target.value)}
          placeholder="e.g., 192.168.1.0/24"
          spellCheck={false}
        />
        {error && (
          <div className="validation-error">
            <span className="validation-error-icon">
              <AlertTriangle size={16} strokeWidth={2} aria-hidden />
              <span>{error}</span>
            </span>
          </div>
        )}
      </div>

      <div className="form-group">
        <label className="form-label">Return Value for Matches</label>
        <select
          className="form-input"
          value={String(returnValue)}
          onChange={(e) => setReturnValue(e.target.value === 'true')}
        >
          <option value="true">true</option>
          <option value="false">false</option>
        </select>
      </div>

      <div className="examples-section">
        <h5>Examples</h5>
        <div className="examples-grid">
          {examples.map((ex, idx) => (
            <button
              key={idx}
              type="button"
              className="example-btn"
              onClick={() => handleIpChange(ex)}
            >
              <code>{ex}</code>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};


