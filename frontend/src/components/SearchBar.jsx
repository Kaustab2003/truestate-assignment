import React from 'react';
import './SearchBar.css';

export default function SearchBar({ value, onChange, loading }) {
  return (
    <div className="card search-bar-container">
      <div className="search-input-wrapper">
        <svg className="search-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8"/>
          <path d="m21 21-4.35-4.35"/>
        </svg>
        <input
          type="text"
          className="search-input"
          placeholder="🔍 Search by customer name or phone..."
          value={value}
          onChange={e => onChange(e.target.value)}
          disabled={loading}
        />
        {loading && (
          <div className="loading-spinner"></div>
        )}
      </div>
      {loading && <span className="search-status">Searching...</span>}
    </div>
  );
}
