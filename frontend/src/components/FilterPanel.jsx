import React from 'react';
import './FilterPanel.css';

export default function FilterPanel({ filters, onChange }) {
  const update = partial => {
    onChange({ ...filters, ...partial });
  };

  const toggleMulti = (key, value) => {
    const current = filters[key] || [];
    if (current.includes(value)) {
      update({ [key]: current.filter(v => v !== value) });
    } else {
      update({ [key]: [...current, value] });
    }
  };

  return (
    <div className="card filter-panel">
      <h3 className="filter-title">🎯 Filters</h3>

      <div className="filter-section">
        <strong className="filter-label">📍 Customer Region</strong>
        <div className="filter-options">
          {['North', 'South', 'East', 'West'].map(r => (
            <label key={r} style={{ display: 'block' }}>
              <input
                type="checkbox"
                checked={filters.regions.includes(r)}
                onChange={() => toggleMulti('regions', r)}
              />
              {' '}{r}
            </label>
          ))}
        </div>
      </div>

      <div className="filter-section">
        <strong className="filter-label">👤 Gender</strong>
        <div className="filter-options">
          {['Male', 'Female', 'Other'].map(g => (
            <label key={g}>
              <input
                type="checkbox"
                checked={filters.genders.includes(g)}
                onChange={() => toggleMulti('genders', g)}
              />
              <span>{g}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="filter-section">
        <strong className="filter-label">🏷️ Product Category</strong>
        <input
          type="text"
          placeholder="Comma-separated categories"
          value={filters.categories.join(',')}
          onChange={e =>
            update({
              categories: e.target.value
                .split(',')
                .map(v => v.trim())
                .filter(Boolean)
            })
          }
        />
      </div>

      <div className="filter-section">
        <strong className="filter-label">🔖 Tags</strong>
        <input
          type="text"
          placeholder="Comma-separated tags"
          value={filters.tags.join(',')}
          onChange={e =>
            update({
              tags: e.target.value
                .split(',')
                .map(v => v.trim())
                .filter(Boolean)
            })
          }
        />
      </div>

      <div className="filter-section">
        <strong className="filter-label">💳 Payment Method</strong>
        <div className="filter-options">
          {['UPI', 'Card', 'Cash', 'NetBanking'].map(pm => (
            <label key={pm}>
              <input
                type="checkbox"
                checked={filters.paymentMethods.includes(pm)}
                onChange={() => toggleMulti('paymentMethods', pm)}
              />
              <span>{pm}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="filter-section">
        <strong className="filter-label">🎂 Age Range</strong>
        <div className="controls-row">
          <input
            type="number"
            placeholder="Min"
            value={filters.minAge}
            onChange={e => update({ minAge: e.target.value })}
          />
          <input
            type="number"
            placeholder="Max"
            value={filters.maxAge}
            onChange={e => update({ maxAge: e.target.value })}
          />
        </div>
      </div>

      <div className="filter-section">
        <strong className="filter-label">📅 Date Range</strong>
        <div className="controls-row">
          <input
            type="date"
            value={filters.startDate}
            onChange={e => update({ startDate: e.target.value })}
          />
          <input
            type="date"
            value={filters.endDate}
            onChange={e => update({ endDate: e.target.value })}
          />
        </div>
      </div>
    </div>
  );
}
