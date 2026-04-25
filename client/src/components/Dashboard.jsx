import React from 'react';
import IdeaCard from './IdeaCard';

export default function Dashboard({ ideas = [] }) {
  const total = ideas.length;
  
  const statusCounts = ideas.reduce((acc, idea) => {
    const s = idea.status?.toLowerCase() || 'captured';
    acc[s] = (acc[s] || 0) + 1;
    return acc;
  }, {});
  
  const categoryCounts = ideas.reduce((acc, idea) => {
    const c = idea.category || 'Other';
    acc[c] = (acc[c] || 0) + 1;
    return acc;
  }, {});

  const building = statusCounts['building'] || 0;
  const done = statusCounts['done'] || 0;
  const streak = "🔥 7d"; // Mocked streak

  // Progress bar logic
  const renderBreakdownRow = (label, count, maxCount) => {
    const percent = maxCount === 0 ? 0 : (count / maxCount) * 100;
    const isDoneOrBuilding = label === 'Done' || label === 'Building';
    const activeColor = isDoneOrBuilding ? 'var(--accent)' : 'var(--text-secondary)';
    return (
      <div className="breakdown-row" key={label}>
        <div className="breakdown-label">{label}</div>
        <div className="progress-bar-bg">
          <div className="progress-bar-fill" style={{ width: `${percent}%`, backgroundColor: count > 0 ? activeColor : 'var(--bg-elevated)' }}></div>
        </div>
        <div className="breakdown-count">{count}</div>
      </div>
    );
  };

  const statusLabels = ['Captured', 'Exploring', 'Building', 'Done', 'Dropped'];
  const maxStatusCount = Math.max(...Object.values(statusCounts), 1);
  
  const categoryLabels = ['App', 'Business', 'Social', 'Random', 'Other'];
  const maxCategoryCount = Math.max(...Object.values(categoryCounts), 1);

  const recentIdeas = [...ideas].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 5);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2xl)' }}>
      {/* Top Stats */}
      <div className="stat-cards-row">
        <div className="stat-card">
          <div className="stat-label">Total</div>
          <div className="stat-value">{total}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Building</div>
          <div className="stat-value">{building}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Done</div>
          <div className="stat-value">{done}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Streak</div>
          <div className="stat-value">{streak}</div>
        </div>
      </div>

      {/* Breakdowns */}
      <div style={{ display: 'flex', gap: 'var(--space-2xl)', flexWrap: 'wrap' }}>
        <div style={{ flex: '1 1 300px' }}>
          <h3 style={{ fontSize: '15px', fontWeight: 500, marginBottom: 'var(--space-lg)' }}>Status Breakdown</h3>
          <div className="stat-card" style={{ padding: 'var(--space-xl)' }}>
            {statusLabels.map(label => 
              renderBreakdownRow(label, statusCounts[label.toLowerCase()] || 0, maxStatusCount)
            )}
          </div>
        </div>
        
        <div style={{ flex: '1 1 300px' }}>
          <h3 style={{ fontSize: '15px', fontWeight: 500, marginBottom: 'var(--space-lg)' }}>Category Breakdown</h3>
          <div className="stat-card" style={{ padding: 'var(--space-xl)' }}>
            {categoryLabels.map(label => 
              renderBreakdownRow(label, categoryCounts[label] || 0, maxCategoryCount)
            )}
          </div>
        </div>
      </div>

      {/* Recent Ideas */}
      <div>
        <h3 style={{ fontSize: '15px', fontWeight: 500, marginBottom: 'var(--space-lg)' }}>Recent Ideas</h3>
        {recentIdeas.length > 0 ? (
          <div className="ideas-grid">
            {recentIdeas.map(idea => (
              <IdeaCard key={idea.id || idea._id} idea={idea} />
            ))}
          </div>
        ) : (
          <div style={{ color: 'var(--text-muted)', fontSize: '13px' }}>No ideas yet.</div>
        )}
      </div>
    </div>
  );
}
