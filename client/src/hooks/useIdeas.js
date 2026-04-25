import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';

const API = '/api/ideas';

export default function useIdeas(toast) {
  const [ideas, setIdeas] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchIdeas = useCallback(async () => {
    try {
      const { data } = await axios.get(API);
      setIdeas(data);
    } catch (err) {
      console.error('Failed to fetch ideas:', err);
      toast?.error('Failed to load ideas');
    }
  }, [toast]);

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      await fetchIdeas();
      setIsLoading(false);
    };
    loadData();
  }, [fetchIdeas]);

  const addIdea = async (newIdea) => {
    try {
      await axios.post(API, newIdea);
      toast?.success('Idea saved');
      await fetchIdeas();
    } catch (err) {
      console.error('Add error:', err);
      toast?.error('Failed to save — try again');
    }
  };

  const updateIdea = async (id, updates) => {
    // Optimistic update for status
    const previousIdeas = [...ideas];
    if (updates.status) {
      setIdeas(ideas.map(i => i.id === id || i._id === id ? { ...i, status: updates.status } : i));
    }

    try {
      await axios.put(`${API}/${id}`, updates);
      if (updates.status) toast?.success('Status updated');
      if (updates.notes) toast?.success('Notes saved');
      await fetchIdeas();
    } catch (err) {
      console.error('Update error:', err);
      toast?.error('Failed to update');
      if (updates.status) {
        setIdeas(previousIdeas); // Revert on failure
      }
    }
  };

  const deleteIdea = async (id) => {
    try {
      await axios.delete(`${API}/${id}`);
      toast?.success('Idea deleted');
      await fetchIdeas();
    } catch (err) {
      console.error('Delete error:', err);
      toast?.error('Failed to delete');
    }
  };

  return {
    ideas,
    isLoading,
    addIdea,
    updateIdea,
    deleteIdea,
    refresh: fetchIdeas
  };
}
