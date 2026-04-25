import React, { useState, useRef, useEffect } from 'react';
import { getStatusClass } from '../utils/statusColors';

const STATUS_OPTIONS = ['Captured', 'Exploring', 'Building', 'Done', 'Dropped'];

export default function StatusBadge({ status, onChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (newStatus, e) => {
    e.stopPropagation();
    onChange?.(newStatus);
    setIsOpen(false);
  };

  const toggleDropdown = (e) => {
    e.stopPropagation();
    setIsOpen(!isOpen);
  };

  return (
    <div style={{ position: 'relative' }} ref={dropdownRef}>
      <div 
        className={`status-badge ${getStatusClass(status)}`}
        onClick={toggleDropdown}
      >
        {status || 'Captured'} ▾
      </div>
      
      {isOpen && (
        <div className="status-dropdown">
          {STATUS_OPTIONS.map(opt => (
            <div 
              key={opt}
              className="status-option"
              onClick={(e) => handleSelect(opt, e)}
            >
              {opt}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
