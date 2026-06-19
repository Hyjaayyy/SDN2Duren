import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { useData } from '../contexts/DataContext';
import { fetchWithCache, localCache } from '../lib/cache';

export function useClasses() {
  const { classes, loading, errors } = useData();
  return { data: classes, loading: loading.classes, error: errors.classes };
}

export function useAllClasses() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [count, setCount] = useState(0);

  const refetch = useCallback(async (force = false) => {
    setLoading(true);
    try {
      if (force) {
        localCache.delete('classes-all');
      }
      const classesList = await fetchWithCache('classes-all', async () => {
        const { data: res, error } = await supabase
          .from('classes')
          .select('*')
          .order('sort_order', { ascending: true });
        if (error) throw error;
        return res || [];
      });
      setData(classesList);
      setCount(classesList.length);
      setError(null);
    } catch (err) {
      console.error('Error fetching admin classes:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refetch();
  }, [refetch]);

  return { data, loading, error, count, refetch: () => refetch(true) };
}
