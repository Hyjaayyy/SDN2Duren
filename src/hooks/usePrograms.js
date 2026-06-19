import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { useData } from '../contexts/DataContext';
import { fetchWithCache, localCache } from '../lib/cache';

export function usePrograms() {
  const { programs, loading, errors } = useData();
  return { data: programs, loading: loading.programs, error: errors.programs };
}

export function useAllPrograms() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const refetch = useCallback(async (force = false) => {
    setLoading(true);
    try {
      if (force) {
        localCache.delete('programs-all');
      }
      const programsList = await fetchWithCache('programs-all', async () => {
        const { data: res, error } = await supabase
          .from('programs')
          .select('*')
          .order('sort_order', { ascending: true });
        if (error) throw error;
        return res || [];
      });
      setData(programsList);
      setError(null);
    } catch (err) {
      console.error('Error fetching admin programs:', err);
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
