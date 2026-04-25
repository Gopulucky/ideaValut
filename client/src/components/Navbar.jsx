import React from 'react';
import { HiOutlinePlus, HiOutlineSparkles } from 'react-icons/hi2';

export default function Navbar({ onNewIdea, ideaCount }) {
  return (
    <nav className="sticky top-0 z-50 glass-strong">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Title */}
          <div className="flex items-center gap-3">
            <div className="relative">
              <span className="text-2xl" role="img" aria-label="lightbulb">💡</span>
              <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-vault-amber rounded-full animate-pulse" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-vault-text">
                IdeaVault
              </h1>
              <p className="text-[11px] text-vault-text-muted -mt-0.5 tracking-wide">
                Idea Intelligence System
              </p>
            </div>
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-4">
            {/* Idea Counter */}
            {ideaCount > 0 && (
              <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-vault-amber-soft">
                <HiOutlineSparkles className="w-3.5 h-3.5 text-vault-amber" />
                <span className="text-xs font-semibold text-vault-amber">
                  {ideaCount} idea{ideaCount !== 1 ? 's' : ''}
                </span>
              </div>
            )}

            {/* New Idea Button */}
            <button
              id="new-idea-button"
              onClick={onNewIdea}
              className="flex items-center gap-2 px-4 py-2 rounded-xl font-semibold text-sm
                         bg-gradient-to-r from-vault-amber to-amber-500
                         text-vault-bg hover:from-amber-400 hover:to-amber-500
                         shadow-lg shadow-vault-amber/20 hover:shadow-vault-amber/30
                         active:scale-[0.97] transition-all duration-200 cursor-pointer"
            >
              <HiOutlinePlus className="w-4 h-4 stroke-[2.5]" />
              <span className="hidden sm:inline">New Idea</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
