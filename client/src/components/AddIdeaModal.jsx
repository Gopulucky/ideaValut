import React, { useState, useEffect } from 'react';

const CATEGORIES = ['App', 'Business', 'Social', 'Random', 'Other'];

export default function AddIdeaModal({ isOpen, onClose, onSave }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Other');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

  // Reset form when modal opens/closes
  useEffect(() => {
    if (isOpen) {
      setTitle('');
      setDescription('');
      setCategory('Other');
      setNotes('');
      setError('');
    }
  }, [isOpen]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSave = () => {
    if (!title.trim()) {
      setError('Title is required');
      return;
    }
    
    // Save
    onSave({
      title: title.trim(),
      description: description.trim(),
      category,
      notes: notes.trim(),
      status: 'Captured'
    });
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title">New Idea</div>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <div className="form-group">
          <label className="form-label">Title *</label>
          <input 
            type="text" 
            className={`form-input ${error ? 'error' : ''}`}
            placeholder="What's the idea?"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value.substring(0, 100));
              if (error) setError('');
            }}
          />
          {error && <div className="field-error">{error}</div>}
          <div className={`char-counter ${title.length >= 90 ? 'near-limit' : ''} ${title.length >= 100 ? 'at-limit' : ''}`}>
            {title.length}/100
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Description</label>
          <textarea 
            className="form-textarea"
            placeholder="Describe it briefly..."
            value={description}
            onChange={(e) => setDescription(e.target.value.substring(0, 500))}
          ></textarea>
          <div className={`char-counter ${description.length >= 450 ? 'near-limit' : ''} ${description.length >= 500 ? 'at-limit' : ''}`}>
            {description.length}/500
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Category</label>
          <div className="category-selector">
            {CATEGORIES.map(cat => (
              <button 
                key={cat}
                className={`category-btn ${category === cat ? 'selected' : ''}`}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Notes (paste your Anti-Gravity summary)</label>
          <textarea 
            className="form-textarea"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          ></textarea>
        </div>

        <div className="modal-footer">
          <button className="btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn-primary" onClick={handleSave}>Save Idea →</button>
        </div>
      </div>
    </div>
  );
}
