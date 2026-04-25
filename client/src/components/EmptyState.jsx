import React from 'react';

export default function EmptyState({ icon = '💡', title = 'No data', subtitle = '', actionButton = null }) {
  return (
    <div className="empty-state">
      <div className="empty-state-icon">{icon}</div>
      <div className="empty-state-title">{title}</div>
      {subtitle && <div className="empty-state-subtitle">{subtitle}</div>}
      {actionButton && <div style={{ marginTop: 'var(--space-md)' }}>{actionButton}</div>}
    </div>
  );
}
