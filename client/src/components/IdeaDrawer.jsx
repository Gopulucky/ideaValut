import React, { useEffect, useState } from 'react';
import StatusBadge from './StatusBadge';
import { formatDate } from '../utils/formatDate';

export default function IdeaDrawer({ idea, isOpen, onClose, onUpdate, onDelete }) {
  const [editingNotes, setEditingNotes] = useState(false);
  const [notesInput, setNotesInput] = useState('');

  useEffect(() => {
    if (idea) {
      setNotesInput(idea.notes || '');
      setEditingNotes(false);
    }
  }, [idea]);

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

  if (!idea) return null;

  const { id, title, description, category, status, createdAt, _id } = idea;
  const displayId = id || _id;
  const shortId = displayId ? String(displayId).slice(-3).padStart(3, '0') : '000';
  const categoryClass = `var(--cat-${category?.toLowerCase() || 'other'})`;

  const handleSaveNotes = () => {
    onUpdate(displayId, { notes: notesInput });
    setEditingNotes(false);
  };

  const handleDelete = () => {
    // Delete Confirmation
    if (window.confirm('Are you sure you want to delete this idea?')) {
      onDelete(displayId);
      onClose();
    }
  };

  return (
    <>
      {isOpen && <div className="drawer-overlay" onClick={onClose}></div>}
      <div className={`drawer ${isOpen ? 'open' : ''}`}>
        
        {/* Top actions */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <button className="btn-secondary" style={{ border: 'none', padding: '4px' }} onClick={onClose}>
            ← Back
          </button>
          <div style={{ display: 'flex', gap: 'var(--space-sm)' }}>
            <button className="btn-secondary" style={{ padding: '4px 8px', fontSize: '11px', color: '#e74c3c', borderColor: '#e74c3c' }} onClick={handleDelete}>
              Delete
            </button>
          </div>
        </div>
        
        <hr className="card-divider" />

        {/* Header */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-sm)' }}>
            <div className="card-category">
              <span className="category-dot" style={{ backgroundColor: categoryClass }}></span>
              {category || 'Other'}
            </div>
            <StatusBadge status={status} onChange={(newStatus) => onUpdate(displayId, { status: newStatus })} />
          </div>
          <h2 style={{ fontSize: '20px', fontWeight: 600, lineHeight: 1.4, marginBottom: 'var(--space-xs)' }}>{title}</h2>
          <div className="drawer-id">
            {formatDate(createdAt)} · #{shortId}
          </div>
        </div>

        <hr className="card-divider" />

        {/* Description */}
        {description && (
          <>
            <div>
              <div className="drawer-section-label">DESCRIPTION</div>
              <div style={{ fontSize: '14px', lineHeight: 1.6, color: 'var(--text-primary)' }}>
                {description}
              </div>
            </div>
            <hr className="card-divider" />
          </>
        )}

        {/* Notes */}
        <div>
          <div className="drawer-section-label">ANTI-GRAVITY NOTES</div>
          
          {editingNotes ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
              <textarea 
                className="form-textarea" 
                value={notesInput}
                onChange={(e) => setNotesInput(e.target.value)}
                autoFocus
              />
              <div style={{ display: 'flex', gap: 'var(--space-sm)', justifyContent: 'flex-end' }}>
                <button className="btn-secondary" onClick={() => {
                  setNotesInput(idea.notes || '');
                  setEditingNotes(false);
                }}>Cancel</button>
                <button className="btn-primary" onClick={handleSaveNotes}>Save</button>
              </div>
            </div>
          ) : (
            <div>
              {idea.notes ? (
                <div className="notes-block">📝 {idea.notes}</div>
              ) : (
                <div style={{ fontSize: '13px', color: 'var(--text-muted)', fontStyle: 'italic', marginBottom: 'var(--space-md)' }}>
                  No Anti-Gravity notes yet.<br />
                  Log this idea → bring it to Claude → paste the summary here.
                </div>
              )}
              <button 
                className="btn-secondary" 
                style={{ marginTop: 'var(--space-md)', fontSize: '12px', padding: '6px 12px' }}
                onClick={() => setEditingNotes(true)}
              >
                {idea.notes ? 'Edit Notes' : '+ Add Notes'}
              </button>
            </div>
          )}
        </div>

      </div>
    </>
  );
}
