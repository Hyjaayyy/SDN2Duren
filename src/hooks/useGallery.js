import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { useData } from '../contexts/DataContext';
import { fetchWithCache, localCache } from '../lib/cache';

export function useGallery() {
  const { gallery, loading, errors } = useData();
  return { data: gallery, loading: loading.gallery, error: errors.gallery };
}

export function useAllGallery() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const refetch = useCallback(async (force = false) => {
    setLoading(true);
    try {
      if (force) {
        localCache.delete('gallery-all');
      }
      const galleryList = await fetchWithCache('gallery-all', async () => {
        const { data: res, error } = await supabase
          .from('gallery')
          .select('*')
          .order('sort_order', { ascending: true });
        if (error) throw error;
        return res || [];
      });
      setData(galleryList);
      setError(null);
    } catch (err) {
      console.error('Error fetching admin gallery:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refetch();
  }, [refetch]);

  return { data, loading, error, refetch: () => refetch(true) };
}
