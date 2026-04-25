import React from 'react';
import IdeaCard from './IdeaCard';
import { HiOutlineLightBulb, HiOutlineSparkles } from 'react-icons/hi2';

export default function IdeaList({ ideas, onUpdate, onDelete, onEdit }) {
  if (!ideas || ideas.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 animate-fade-in-up">
        <div className="relative mb-6">
          <div className="w-24 h-24 rounded-3xl bg-vault-amber-soft flex items-center justify-center">
            <HiOutlineLightBulb className="w-12 h-12 text-vault-amber" />
          </div>
          <div className="absolute -top-2 -right-2 p-2 rounded-xl bg-vault-violet-soft animate-pulse">
            <HiOutlineSparkles className="w-5 h-5 text-vault-violet" />
          </div>
        </div>
        <h3 className="text-xl font-bold text-vault-text mb-2">
          No ideas yet
        </h3>
        <p className="text-sm text-vault-text-secondary text-center max-w-md mb-6 leading-relaxed">
          Every great product started as a single thought.
          <br />
          Log your first idea and begin building your vault.
        </p>
        <div className="flex items-center gap-2 px-4 py-2 rounded-xl glass text-xs text-vault-text-muted">
          <span>💡</span>
          <span>Click <strong className="text-vault-amber">New Idea</strong> above to get started</span>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 stagger-children">
      {ideas.map((idea) => (
        <IdeaCard
          key={idea.id}
          idea={idea}
          onUpdate={onUpdate}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
}
