import React from 'react';
import './PaginationControls.css';

export default function PaginationControls({
  page,
  totalPages,
  onPageChange
}) {
  return (
    <div className="card pagination-card">
      <div className="pagination">
        <button
          className="pagination-btn"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
        >
          <span className="btn-icon">←</span>
          Previous
        </button>
        <span className="page-indicator">
          <span className="current-page">{page}</span>
          <span className="page-separator">/</span>
          <span className="total-pages">{totalPages}</span>
        </span>
        <button
          className="pagination-btn"
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
        >
          Next
          <span className="btn-icon">→</span>
        </button>
      </div>
    </div>
  );
}
