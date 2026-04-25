import React, { useState, useEffect, useRef } from 'react';
import { HiOutlineXMark, HiOutlineLightBulb } from 'react-icons/hi2';

const CATEGORIES = ['App', 'Business', 'Social', 'Random', 'Other'];

export default function IdeaForm({ isOpen, onClose, onSubmit, editingIdea }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Other');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const titleRef = useRef(null);

  // Populate form when editing
  useEffect(() => {
    if (editingIdea) {
      setTitle(editingIdea.title || '');
      setDescription(editingIdea.description || '');
      setCategory(editingIdea.category || 'Other');
    } else {
      setTitle('');
      setDescription('');
      setCategory('Other');
    }
  }, [editingIdea, isOpen]);

  // Auto-focus title when modal opens
  useEffect(() => {
    if (isOpen && titleRef.current) {
      setTimeout(() => titleRef.current?.focus(), 150);
    }
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    setIsSubmitting(true);
    try {
      await onSubmit({ title, description, category });
      setTitle('');
      setDescription('');
      setCategory('Other');
      onClose();
    } catch (err) {
      console.error('Submit failed:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

      {/* Modal */}
      <div
        className="relative w-full max-w-lg glass-strong rounded-2xl shadow-2xl animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-vault-border">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-vault-amber-soft">
              <HiOutlineLightBulb className="w-5 h-5 text-vault-amber" />
            </div>
            <h2 className="text-lg font-bold text-vault-text">
              {editingIdea ? 'Edit Idea' : 'New Idea'}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-white/5 text-vault-text-muted hover:text-vault-text transition-colors cursor-pointer"
          >
            <HiOutlineXMark className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          {/* Title */}
          <div>
            <label htmlFor="idea-title" className="block text-sm font-medium text-vault-text-secondary mb-1.5">
              Title <span className="text-vault-rose">*</span>
            </label>
            <input
              ref={titleRef}
              id="idea-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="What's the big idea?"
              className="w-full px-4 py-3 rounded-xl bg-vault-bg border border-vault-border
                         text-vault-text placeholder-vault-text-muted
                         focus:border-vault-amber focus:ring-2 focus:ring-vault-amber/20
                         transition-all duration-200 text-sm"
              required
            />
          </div>

          {/* Description */}
          <div>
            <label htmlFor="idea-description" className="block text-sm font-medium text-vault-text-secondary mb-1.5">
              Description
            </label>
            <textarea
              id="idea-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe your idea... What problem does it solve? Who is it for?"
              rows={4}
              className="w-full px-4 py-3 rounded-xl bg-vault-bg border border-vault-border
                         text-vault-text placeholder-vault-text-muted resize-none
                         focus:border-vault-amber focus:ring-2 focus:ring-vault-amber/20
                         transition-all duration-200 text-sm"
            />
          </div>

          {/* Category */}
          <div>
            <label htmlFor="idea-category" className="block text-sm font-medium text-vault-text-secondary mb-1.5">
              Category
            </label>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer
                    ${category === cat
                      ? 'bg-vault-amber text-vault-bg shadow-lg shadow-vault-amber/20'
                      : 'bg-vault-bg border border-vault-border text-vault-text-secondary hover:border-vault-border-hover hover:text-vault-text'
                    }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Submit */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={!title.trim() || isSubmitting}
              className="w-full py-3 rounded-xl font-semibold text-sm
                         bg-gradient-to-r from-vault-amber to-amber-500 text-vault-bg
                         hover:from-amber-400 hover:to-amber-500
                         shadow-lg shadow-vault-amber/20 hover:shadow-vault-amber/30
                         disabled:opacity-50 disabled:cursor-not-allowed
                         active:scale-[0.98] transition-all duration-200 cursor-pointer"
            >
              {isSubmitting
                ? 'Saving...'
                : editingIdea
                  ? '✏️ Update Idea'
                  : '💡 Log This Idea'
              }
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
