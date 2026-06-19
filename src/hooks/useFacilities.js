import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { useData } from '../contexts/DataContext';
import { fetchWithCache, localCache } from '../lib/cache';

export function useFacilities() {
  const { facilities, loading, errors } = useData();
  return { data: facilities, loading: loading.facilities, error: errors.facilities };
}

export function useAllFacilities() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const refetch = useCallback(async (force = false) => {
    setLoading(true);
    try {
      if (force) {
        localCache.delete('facilities-all');
      }
      const facilitiesList = await fetchWithCache('facilities-all', async () => {
        const { data: res, error } = await supabase
          .from('facilities')
          .select('*')
          .order('sort_order', { ascending: true });
        if (error) throw error;
        return res || [];
      });
      setData(facilitiesList);
      setError(null);
    } catch (err) {
      console.error('Error fetching admin facilities:', err);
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
