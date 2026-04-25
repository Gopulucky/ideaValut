import React from 'react';

export default function Sidebar({ activeNav = 'Dashboard', onNavChange }) {
  return (
    <aside className="sidebar">
      <div className="nav-item" style={{ paddingBottom: 'var(--space-md)' }}>
        <span style={{ fontFamily: 'DM Mono', fontSize: '18px', fontWeight: 500 }}>
          💡 <span style={{ color: 'var(--text-primary)' }}>Idea</span><span style={{ color: 'var(--accent)' }}>Vault</span>
        </span>
      </div>

      <div style={{ borderTop: '1px solid var(--border)', margin: 'var(--space-sm) 0' }}></div>

      <div 
        className={`nav-item ${activeNav === 'Dashboard' ? 'active' : ''}`}
        onClick={() => onNavChange('Dashboard')}
      >
        ◉ Dashboard
      </div>
      <div 
        className={`nav-item ${activeNav === 'All Ideas' ? 'active' : ''}`}
        onClick={() => onNavChange('All Ideas')}
      >
        All Ideas
      </div>

      <div style={{ borderTop: '1px solid var(--border)', margin: 'var(--space-sm) 0' }}></div>
      <div className="nav-section-label">CATEGORIES</div>

      <div className="nav-item">
        <span className="category-dot" style={{ backgroundColor: 'var(--cat-app)' }}></span>
        App
      </div>
      <div className="nav-item">
        <span className="category-dot" style={{ backgroundColor: 'var(--cat-business)' }}></span>
        Business
      </div>
      <div className="nav-item">
        <span className="category-dot" style={{ backgroundColor: 'var(--cat-social)' }}></span>
        Social
      </div>
      <div className="nav-item">
        <span className="category-dot" style={{ backgroundColor: 'var(--cat-random)' }}></span>
        Random
      </div>
      <div className="nav-item">
        <span className="category-dot" style={{ backgroundColor: 'var(--cat-other)' }}></span>
        Other
      </div>

      <div style={{ borderTop: '1px solid var(--border)', margin: 'var(--space-sm) 0', marginTop: 'auto' }}></div>

      <div style={{ padding: 'var(--space-md) var(--space-lg)', fontSize: '12px', color: 'var(--text-muted)', lineHeight: 1.6 }}>
        <div>Total Ideas: 0</div>
        <div>This week: 0</div>
        <div>Streak: 🔥 0 days</div>
      </div>
    </aside>
  );
}
