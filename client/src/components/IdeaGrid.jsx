import React from 'react';
import IdeaCard from './IdeaCard';
import EmptyState from './EmptyState';

export default function IdeaGrid({ ideas = [], onStatusChange, onOpenIdea, onAddIdea }) {
  if (ideas.length === 0) {
    return (
      <EmptyState 
        icon="💡"
        title="No ideas yet."
        subtitle="Your first idea is waiting."
        actionButton={
          <button className="btn-primary" onClick={onAddIdea}>
            + Add your first idea
          </button>
        }
      />
    );
  }

  return (
    <div className="ideas-grid">
      {ideas.map(idea => (
        <IdeaCard 
          key={idea.id || idea._id || Math.random()} 
          idea={idea} 
          onStatusChange={onStatusChange}
          onOpen={onOpenIdea}
        />
      ))}
    </div>
  );
}
