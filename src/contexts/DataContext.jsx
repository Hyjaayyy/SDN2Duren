import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { fetchWithCache, localCache } from '../lib/cache';

const DataContext = createContext(null);

export function DataProvider({ children }) {
  const [state, setState] = useState({
    news: [],
    gallery: [],
    programs: [],
    facilities: [],
    testimonials: [],
    classes: [],
    activities: [],
    loading: {
      news: true,
      gallery: true,
      programs: true,
      facilities: true,
      testimonials: true,
      classes: true,
      activities: true
    },
    errors: {}
  });

  const fetchData = useCallback(async (entity, queryFn) => {
    setState(prev => ({
      ...prev,
      loading: { ...prev.loading, [entity]: true }
    }));
    try {
      const data = await fetchWithCache(`public-${entity}`, queryFn);
      setState(prev => ({
        ...prev,
        [entity]: data,
        loading: { ...prev.loading, [entity]: false }
      }));
    } catch (err) {
      console.error(`DataProvider fetch error [${entity}]:`, err);
      setState(prev => ({
        ...prev,
        loading: { ...prev.loading, [entity]: false },
        errors: { ...prev.errors, [entity]: err }
      }));
    }
  }, []);

  const loadAll = useCallback(() => {
    fetchData('news', async () => {
      const { data, error } = await supabase
        .from('news')
        .select('*')
        .eq('is_published', true)
        .order('published_at', { ascending: false });
      if (error) throw error;
      return data || [];
    });

    fetchData('gallery', async () => {
      const { data, error } = await supabase
        .from('gallery')
        .select('*')
        .eq('is_active', true)
        .order('sort_order', { ascending: true });
      if (error) throw error;
      return data || [];
    });

    fetchData('programs', async () => {
      const { data, error } = await supabase
        .from('programs')
        .select('*')
        .eq('is_active', true)
        .order('sort_order', { ascending: true });
      if (error) throw error;
      return data || [];
    });

    fetchData('facilities', async () => {
      const { data, error } = await supabase
        .from('facilities')
        .select('*')
        .eq('is_active', true)
        .order('sort_order', { ascending: true });
      if (error) throw error;
      return data || [];
    });

    fetchData('testimonials', async () => {
      const { data, error } = await supabase
        .from('testimonials')
        .select('*')
        .eq('is_active', true)
        .order('sort_order', { ascending: true });
      if (error) throw error;
      return data || [];
    });

    fetchData('classes', async () => {
      const { data, error } = await supabase
        .from('classes')
        .select('*')
        .eq('is_active', true)
        .order('sort_order', { ascending: true });
      if (error) throw error;
      return data || [];
    });

    fetchData('activities', async () => {
      const { data, error } = await supabase
        .from('activities')
        .select('*')
        .eq('is_active', true)
        .order('sort_order', { ascending: true });
      if (error) throw error;
      return data || [];
    });
  }, [fetchData]);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const refreshEntity = useCallback((entity) => {
    localCache.delete(`public-${entity}`);
    // Re-load that specific entity
    if (entity === 'news') {
      fetchData('news', async () => {
        const { data, error } = await supabase.from('news').select('*').eq('is_published', true).order('published_at', { ascending: false });
        if (error) throw error;
        return data || [];
      });
    } else if (entity === 'gallery') {
      fetchData('gallery', async () => {
        const { data, error } = await supabase.from('gallery').select('*').eq('is_active', true).order('sort_order', { ascending: true });
        if (error) throw error;
        return data || [];
      });
    } else if (entity === 'programs') {
      fetchData('programs', async () => {
        const { data, error } = await supabase.from('programs').select('*').eq('is_active', true).order('sort_order', { ascending: true });
        if (error) throw error;
        return data || [];
      });
    } else if (entity === 'facilities') {
      fetchData('facilities', async () => {
        const { data, error } = await supabase.from('facilities').select('*').eq('is_active', true).order('sort_order', { ascending: true });
        if (error) throw error;
        return data || [];
      });
    } else if (entity === 'testimonials') {
      fetchData('testimonials', async () => {
        const { data, error } = await supabase.from('testimonials').select('*').eq('is_active', true).order('sort_order', { ascending: true });
        if (error) throw error;
        return data || [];
      });
    } else if (entity === 'classes') {
      fetchData('classes', async () => {
        const { data, error } = await supabase.from('classes').select('*').eq('is_active', true).order('sort_order', { ascending: true });
        if (error) throw error;
        return data || [];
      });
    } else if (entity === 'activities') {
      fetchData('activities', async () => {
        const { data, error } = await supabase.from('activities').select('*').eq('is_active', true).order('sort_order', { ascending: true });
        if (error) throw error;
        return data || [];
      });
    }
  }, [fetchData]);

  return (
    <DataContext.Provider value={{ ...state, refreshEntity }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}
