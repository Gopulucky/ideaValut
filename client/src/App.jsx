import React, { useState, useMemo } from 'react';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import Dashboard from './components/Dashboard';
import FilterBar from './components/FilterBar';
import IdeaGrid from './components/IdeaGrid';
import AddIdeaModal from './components/AddIdeaModal';
import IdeaDrawer from './components/IdeaDrawer';
import Toast from './components/Toast';
import SkeletonCard from './components/SkeletonCard';
import useToast from './hooks/useToast';
import useIdeas from './hooks/useIdeas';

export default function App() {
  const [activeNav, setActiveNav] = useState('All Ideas');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Filter States
  const [currentStatus, setCurrentStatus] = useState('All');
  const [currentSort, setCurrentSort] = useState('Newest');

  // Modal & Drawer State
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedIdea, setSelectedIdea] = useState(null);

  // Custom Hooks
  const { toasts, success, error } = useToast();
  // Pass success and error callbacks safely
  const toastCallbacks = useMemo(() => ({ success, error }), [success, error]);
  const { ideas, isLoading, addIdea, updateIdea, deleteIdea } = useIdeas(toastCallbacks);

  // Filtering and Sorting
  const filteredIdeas = useMemo(() => {
    let result = [...ideas];
    
    // Search
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(idea => 
        (idea.title && idea.title.toLowerCase().includes(q)) ||
        (idea.description && idea.description.toLowerCase().includes(q))
      );
    }

    // Status Filter
    if (currentStatus !== 'All') {
      result = result.filter(idea => idea.status?.toLowerCase() === currentStatus.toLowerCase());
    }

    // Sorting
    if (currentSort === 'Newest') {
      result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    } else if (currentSort === 'Oldest') {
      result.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
    }

    return result;
  }, [ideas, searchQuery, currentStatus, currentSort]);

  // Handlers
  const handleOpenIdea = (idea) => {
    setSelectedIdea(idea);
  };

  return (
    <div className="app-wrapper">
      <Sidebar activeNav={activeNav} onNavChange={setActiveNav} />
      
      <main className="main-content">
        <TopBar 
          title={activeNav === 'All Ideas' ? `All Ideas (${ideas.length})` : 'Dashboard'} 
          onAddIdea={() => setIsAddModalOpen(true)}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        {activeNav === 'All Ideas' && (
          <FilterBar 
            currentStatus={currentStatus}
            onStatusChange={setCurrentStatus}
            currentSort={currentSort}
            onSortChange={setCurrentSort}
          />
        )}

        <div className="page-body">
          {isLoading ? (
            <div className="ideas-grid">
              {[...Array(6)].map((_, i) => <SkeletonCard key={i} />)}
            </div>
          ) : activeNav === 'Dashboard' ? (
            <Dashboard ideas={ideas} />
          ) : (
            <IdeaGrid 
              ideas={filteredIdeas} 
              onStatusChange={updateIdea}
              onOpenIdea={handleOpenIdea}
              onAddIdea={() => setIsAddModalOpen(true)}
            />
          )}
        </div>
      </main>

      {/* Modals and Overlays */}
      <AddIdeaModal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)} 
        onSave={addIdea} 
      />

      <IdeaDrawer 
        idea={selectedIdea}
        isOpen={!!selectedIdea}
        onClose={() => setSelectedIdea(null)}
        onUpdate={(id, updates) => {
          updateIdea(id, updates);
          // Optimistically update the drawer state if we're viewing it
          setSelectedIdea(prev => ({ ...prev, ...updates }));
        }}
        onDelete={deleteIdea}
      />

      <Toast toasts={toasts} />
    </div>
  );
}
