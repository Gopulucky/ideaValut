import React from 'react';
import StatusBadge from './StatusBadge';
import { formatDate } from '../utils/formatDate';

export default function IdeaCard({ idea, onStatusChange, onOpen }) {
  const { id, title, description, category, status, notes, createdAt } = idea;
  
  const categoryClass = `var(--cat-${category?.toLowerCase() || 'other'})`;

  return (
    <div className="idea-card" onClick={() => onOpen?.(idea)}>
      <div className="card-header">
        <div className="card-category">
          <span className="category-dot" style={{ backgroundColor: categoryClass }}></span>
          {category || 'Other'}
        </div>
        <div onClick={e => e.stopPropagation()}>
          <StatusBadge status={status} onChange={(newStatus) => onStatusChange?.(id, newStatus)} />
        </div>
      </div>

      <div className="card-title">{title}</div>
      
      {description && (
        <div className="card-description">{description}</div>
      )}

      {notes && (
        <>
          <hr className="card-divider" />
          <div className="card-notes">📝 "{notes}"</div>
        </>
      )}

      <div className="card-footer">
        <div className="card-date">{formatDate(createdAt)}</div>
        <button 
          className="btn-secondary" 
          style={{ padding: '4px 8px', fontSize: '11px', border: 'none' }}
          onClick={(e) => {
            e.stopPropagation();
            onOpen?.(idea);
          }}
        >
          Open ↗
        </button>
      </div>
    </div>
  );
}
