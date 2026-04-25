import React from 'react';

export default function SkeletonCard() {
  return (
    <div className="idea-card">
      <div className="card-header" style={{ marginBottom: '8px' }}>
        <div className="skeleton" style={{ height: '14px', width: '60px' }}></div>
        <div className="skeleton" style={{ height: '20px', width: '80px', borderRadius: '10px' }}></div>
      </div>
      
      <div className="skeleton" style={{ height: '20px', width: '90%', marginBottom: '4px' }}></div>
      <div className="skeleton" style={{ height: '20px', width: '70%', marginBottom: '12px' }}></div>
      
      <div className="skeleton" style={{ height: '16px', width: '100%', marginBottom: '4px' }}></div>
      <div className="skeleton" style={{ height: '16px', width: '85%' }}></div>
      
      <div className="card-footer" style={{ marginTop: '16px' }}>
        <div className="skeleton" style={{ height: '14px', width: '80px' }}></div>
        <div className="skeleton" style={{ height: '24px', width: '60px', borderRadius: '4px' }}></div>
      </div>
    </div>
  );
}
