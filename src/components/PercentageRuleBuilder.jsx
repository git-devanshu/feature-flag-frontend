// import { useFlagWizard } from '../contexts/FlagWizardContext';
// import { useEffect, useState } from 'react';
// import './PercentageRuleBuilder.css';

// /**
//  * Percentage Rule Builder Component
//  */
// export const PercentageRuleBuilder = () => {
//   const { wizardState, updateWizardState } = useFlagWizard();

//   const [ruleName, setRuleName] = useState(wizardState.ruleConfig.percentage?.ruleName || '');
//   const [groups, setGroups] = useState(
//     Object.entries(wizardState.ruleConfig.percentage?.distributionGroups || {}).length > 0
//       ? Object.entries(wizardState.ruleConfig.percentage.distributionGroups).map(([name, percentage], idx) => ({
//           id: String(idx + 1),
//           name,
//           percentage: Number(percentage),
//         }))
//       : [
//           { id: '1', name: 'Group A', percentage: 50 },
//           { id: '2', name: 'Group B', percentage: 50 },
//         ]
//   );
//   const [validationError, setValidationError] = useState('');

//   // Update wizard state when groups or rule name change
//   useEffect(() => {
//     const distributionGroups = groups.reduce((acc, g) => {
//       acc[g.name || 'Group'] = Math.round(g.percentage);
//       return acc;
//     }, {});

//     updateWizardState({
//       ruleConfig: {
//         ...wizardState.ruleConfig,
//         percentage: {
//           ruleName: ruleName.trim(),
//           distributionGroups,
//         },
//       },
//     });
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [groups, ruleName]);

//   // Calculate total percentage
//   const totalPercentage = groups.reduce((sum, group) => sum + group.percentage, 0);

//   // Validate percentages
//   useEffect(() => {
//     if (totalPercentage !== 100) {
//       setValidationError(`Total percentage must be 100%. Current: ${totalPercentage.toFixed(1)}%`);
//     } else {
//       setValidationError('');
//     }
//   }, [totalPercentage]);

//   const addGroup = () => {
//     const newId = String(Date.now());
//     const newName = `Group ${String.fromCharCode(65 + groups.length)}`;
//     const remaining = Math.max(0, 100 - totalPercentage);
//     const newPct = Math.min(remaining || 0, 50);

//     setGroups([...groups, { id: newId, name: newName, percentage: newPct }]);
//   };

//   const removeGroup = (id) => {
//     if (groups.length <= 2) {
//       setValidationError('You must have at least 2 groups');
//       return;
//     }

//     const groupToRemove = groups.find((g) => g.id === id);
//     const remainingGroups = groups.filter((g) => g.id !== id);
//     const redistribute = groupToRemove.percentage / remainingGroups.length;
//     const updated = remainingGroups.map((g) => ({ ...g, percentage: g.percentage + redistribute }));
//     setGroups(updated);
//   };

//   const updateGroup = (id, updates) => {
//     setGroups(groups.map((g) => (g.id === id ? { ...g, ...updates } : g)));
//   };

//   const handlePercentageChange = (id, newValue) => {
//     const pct = Math.max(0, Math.min(100, Number(newValue) || 0));
//     setGroups(
//       groups.map((g) => {
//         if (g.id === id) return { ...g, percentage: pct };
//         return g;
//       })
//     );
//   };

//   const normalizePercentages = () => {
//     const currentTotal = groups.reduce((sum, g) => sum + g.percentage, 0);
//     if (currentTotal === 0) {
//       const pct = 100 / groups.length;
//       setGroups(groups.map((g) => ({ ...g, percentage: pct })));
//     } else {
//       const scale = 100 / currentTotal;
//       setGroups(groups.map((g) => ({ ...g, percentage: g.percentage * scale })));
//     }
//   };

//   return (
//     <div className="percentage-rule-builder">
//       <div className="builder-header">
//         <h4>Percentage Distribution</h4>
//         <p className="builder-description">
//           Distribute users across groups using percentage-based targeting
//         </p>
//       </div>

//       <div className="form-group">
//         <label className="form-label">
//           Rule Name <span className="required">*</span>
//         </label>
//         <input
//           type="text"
//           className="form-input"
//           value={ruleName}
//           onChange={(e) => setRuleName(e.target.value)}
//           placeholder="e.g., Beta rollout distribution"
//         />
//       </div>

//       {validationError && (
//         <div className="validation-error">
//           <span>{validationError}</span>
//           <button type="button" className="btn-link" onClick={normalizePercentages}>
//             Normalize to 100%
//           </button>
//         </div>
//       )}

//       <div className="groups-container">
//         {groups.map((group) => (
//           <div key={group.id} className="percentage-group">
//             <div className="group-header">
//               <input
//                 type="text"
//                 className="group-name-input"
//                 value={group.name}
//                 onChange={(e) => updateGroup(group.id, { name: e.target.value })}
//                 placeholder="Group name"
//               />
//               {groups.length > 2 && (
//                 <button
//                   type="button"
//                   className="btn-remove-group"
//                   onClick={() => removeGroup(group.id)}
//                   title="Remove group"
//                 >
//                   ×
//                 </button>
//               )}
//             </div>

//             <div className="group-content">
//               <div className="percentage-control">
//                 <label className="percentage-label">
//                   Percentage: <strong>{group.percentage.toFixed(1)}%</strong>
//                 </label>
//                 <input
//                   type="range"
//                   min="0"
//                   max="100"
//                   step="0.1"
//                   value={group.percentage}
//                   onChange={(e) => handlePercentageChange(group.id, e.target.value)}
//                   className="percentage-slider"
//                 />
//                 <input
//                   type="number"
//                   min="0"
//                   max="100"
//                   step="0.1"
//                   value={group.percentage.toFixed(1)}
//                   onChange={(e) => handlePercentageChange(group.id, e.target.value)}
//                   className="percentage-input"
//                 />
//               </div>

//               <div className="group-preview">
//                 <div
//                   className="percentage-bar"
//                   style={{ width: `${group.percentage}%` }}
//                   title={`${group.name}: ${group.percentage.toFixed(1)}%`}
//                 >
//                   <span className="percentage-bar-label">
//                     {group.percentage > 5 ? `${group.percentage.toFixed(0)}%` : ''}
//                   </span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>

//       <div className="builder-footer">
//         <button type="button" className="btn btn-secondary" onClick={addGroup}>
//           + Add Group
//         </button>
//         <div className="total-percentage">
//           <strong>
//             Total: {totalPercentage.toFixed(1)}%{' '}
//             {totalPercentage === 100 && <span className="success">OK</span>}
//           </strong>
//         </div>
//       </div>
//     </div>
//   );
// };


import { useEffect, useState } from 'react';
import { AlertTriangle, Check, X } from 'lucide-react';
import { useFlagWizard } from '../contexts/FlagWizardContext';
import './PercentageRuleBuilder.css';

export const PercentageRuleBuilder = () => {
  const { wizardState, updateWizardState } = useFlagWizard();

  const [ruleName, setRuleName] = useState(
    wizardState.ruleConfig.percentage?.ruleName || ''
  );

  const [groups, setGroups] = useState(
    Object.entries(
      wizardState.ruleConfig.percentage?.distributionGroups || {}
    ).length > 0
      ? Object.entries(
          wizardState.ruleConfig.percentage.distributionGroups
        ).map(([name, percentage], idx) => ({
          id: String(idx + 1),
          name,
          percentage: Math.round(Number(percentage)), // integer only
        }))
      : [
          { id: '1', name: 'Group A', percentage: 50 },
          { id: '2', name: 'Group B', percentage: 50 },
        ]
  );

  const [validationError, setValidationError] = useState('');

  useEffect(() => {
    const distributionGroups = groups.reduce((acc, g) => {
      acc[g.name || 'Group'] = g.percentage;
      return acc;
    }, {});

    updateWizardState({
      ruleConfig: {
        ...wizardState.ruleConfig,
        percentage: {
          ruleName: ruleName.trim(),
          distributionGroups,
        },
      },
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [groups, ruleName]);

  const totalPercentage = groups.reduce(
    (sum, group) => sum + group.percentage,
    0
  );

  useEffect(() => {
    if (totalPercentage !== 100) {
      setValidationError(
        `Total percentage must be 100%. Current: ${totalPercentage}%`
      );
    } else {
      setValidationError('');
    }
  }, [totalPercentage]);

  const addGroup = () => {
    const newId = String(Date.now());
    const newName = `Group ${String.fromCharCode(65 + groups.length)}`;
    const remaining = Math.max(0, 100 - totalPercentage);
    const newPct = Math.min(remaining, 50);

    setGroups([...groups, { id: newId, name: newName, percentage: newPct }]);
  };

  const removeGroup = (id) => {
    if (groups.length <= 2) {
      setValidationError('You must have at least 2 groups');
      return;
    }

    const removed = groups.find((g) => g.id === id);
    const remainingGroups = groups.filter((g) => g.id !== id);

    const redistribute = Math.floor(
      removed.percentage / remainingGroups.length
    );
    let remainder =
      removed.percentage - redistribute * remainingGroups.length;

    const updated = remainingGroups.map((g) => ({
      ...g,
      percentage: g.percentage + redistribute,
    }));

    for (let i = 0; remainder > 0; i = (i + 1) % updated.length) {
      updated[i].percentage += 1;
      remainder--;
    }

    setGroups(updated);
  };

  const updateGroup = (id, updates) => {
    setGroups(groups.map((g) => (g.id === id ? { ...g, ...updates } : g)));
  };

  const handlePercentageChange = (id, newValue) => {
    const pct = Math.max(0, Math.min(100, parseInt(newValue, 10) || 0));

    setGroups(
      groups.map((g) =>
        g.id === id ? { ...g, percentage: pct } : g
      )
    );
  };

  const normalizePercentages = () => {
    const currentTotal = groups.reduce((sum, g) => sum + g.percentage, 0);

    if (currentTotal === 0) {
      const base = Math.floor(100 / groups.length);
      let remainder = 100 - base * groups.length;

      setGroups(
        groups.map((g) => ({
          ...g,
          percentage: base + (remainder-- > 0 ? 1 : 0),
        }))
      );
    } else {
      let scaled = groups.map((g) => ({
        ...g,
        percentage: Math.floor((g.percentage * 100) / currentTotal),
      }));

      let diff = 100 - scaled.reduce((s, g) => s + g.percentage, 0);

      for (let i = 0; diff > 0; i = (i + 1) % scaled.length) {
        scaled[i].percentage += 1;
        diff--;
      }

      setGroups(scaled);
    }
  };

  return (
    <div className="percentage-rule-builder">
      <div className="builder-header">
        <h4>Percentage Distribution</h4>
        <p className="builder-description">
          Distribute users across groups using percentage-based targeting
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
          placeholder="e.g., Beta rollout distribution"
        />
      </div>

      {validationError && (
        <div className="validation-error">
          <span className="validation-error-icon">
            <AlertTriangle size={16} strokeWidth={2} aria-hidden />
            <span>{validationError}</span>
          </span>
          <button
            type="button"
            className="btn-link"
            onClick={normalizePercentages}
          >
            Normalize to 100%
          </button>
        </div>
      )}

      <div className="groups-container">
        {groups.map((group) => (
          <div key={group.id} className="percentage-group">
            <div className="group-header">
              <input
                type="text"
                className="group-name-input"
                value={group.name}
                onChange={(e) =>
                  updateGroup(group.id, { name: e.target.value })
                }
                placeholder="Group name"
              />
              {groups.length > 2 && (
                <button
                  type="button"
                  className="btn-remove-group"
                  onClick={() => removeGroup(group.id)}
                  title="Remove group"
                  aria-label="Remove group"
                >
                  <X size={16} strokeWidth={2} aria-hidden />
                </button>
              )}
            </div>

            <div className="group-content">
              <div className="percentage-control">
                <label className="percentage-label">
                  Percentage: <strong>{group.percentage}%</strong>
                </label>

                <input
                  type="range"
                  min="0"
                  max="100"
                  step="1"
                  value={group.percentage}
                  onChange={(e) =>
                    handlePercentageChange(group.id, e.target.value)
                  }
                  className="percentage-slider"
                />

                <input
                  type="number"
                  min="0"
                  max="100"
                  step="1"
                  value={group.percentage}
                  onChange={(e) =>
                    handlePercentageChange(group.id, e.target.value)
                  }
                  className="percentage-input"
                />
              </div>

              <div className="group-preview">
                <div
                  className="percentage-bar"
                  style={{ width: `${group.percentage}%` }}
                  title={`${group.name}: ${group.percentage}%`}
                >
                  <span className="percentage-bar-label">
                    {group.percentage > 5 ? `${group.percentage}%` : ''}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="builder-footer">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={addGroup}
        >
          + Add Group
        </button>

        <div className="total-percentage">
          <strong>
            Total: {totalPercentage}%{' '}
            {totalPercentage === 100 && (
              <span className="success percentage-success-icon" aria-hidden>
                <Check strokeWidth={2.5} />
              </span>
            )}
          </strong>
        </div>
      </div>
    </div>
  );
};
