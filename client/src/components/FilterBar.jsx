import React from 'react';

const STATUSES = ['All', 'Captured', 'Exploring', 'Building', 'Done', 'Dropped'];
const SORTS = ['Newest', 'Oldest'];

export default function FilterBar({ currentStatus = 'All', onStatusChange, currentSort = 'Newest', onSortChange }) {
  return (
    <div className="filter-bar">
      <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginRight: 'var(--space-xs)' }}>Status:</div>
      {STATUSES.map(status => (
        <button
          key={status}
          className={`filter-chip ${currentStatus === status ? 'active' : ''}`}
          onClick={() => onStatusChange(status)}
        >
          {status}
        </button>
      ))}
      
      <div style={{ width: '1px', height: '24px', background: 'var(--border)', margin: '0 var(--space-sm)' }}></div>
      
      <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginRight: 'var(--space-xs)' }}>Sort:</div>
      {SORTS.map(sort => (
        <button
          key={sort}
          className={`filter-chip ${currentSort === sort ? 'active' : ''}`}
          onClick={() => onSortChange(sort)}
        >
          {sort}
        </button>
      ))}
    </div>
  );
}
