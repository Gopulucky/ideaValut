import React from 'react';

export default function TopBar({ title, count, onAddIdea, searchQuery, onSearchChange }) {
  return (
    <header className="top-bar">
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <h1 style={{ fontSize: '22px', fontWeight: 600, margin: 0 }}>{title}</h1>
        {count !== undefined && (
          <span className="count-badge">{count}</span>
        )}
      </div>

      <div style={{ flex: 1, display: 'flex', justifyContent: 'center', padding: '0 var(--space-xl)' }}>
        <input 
          type="text" 
          className="search-input" 
          placeholder="Search ideas..." 
          value={searchQuery || ''}
          onChange={(e) => onSearchChange?.(e.target.value)}
        />
      </div>

      <button className="btn-primary" onClick={onAddIdea}>
        + Add Idea
      </button>
    </header>
  );
}
