import React from 'react';
import './SortDropdown.css';

export default function SortDropdown({ value, onChange }) {
  return (
    <div className="card sort-dropdown-container">
      <label className="sort-label">
        <span className="sort-text">📊 Sort by:</span>
        <select className="sort-select" value={value} onChange={e => onChange(e.target.value)}>
          <option value="date_desc">📅 Date (Newest first)</option>
          <option value="date_asc">📅 Date (Oldest first)</option>
          <option value="quantity_desc">📈 Quantity (High to Low)</option>
          <option value="quantity_asc">📉 Quantity (Low to High)</option>
          <option value="name_asc">🔤 Customer Name (A–Z)</option>
          <option value="name_desc">🔤 Customer Name (Z–A)</option>
        </select>
      </label>
    </div>
  );
}
