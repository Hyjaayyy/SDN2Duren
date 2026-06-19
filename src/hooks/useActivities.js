import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { useData } from '../contexts/DataContext';
import { fetchWithCache, localCache } from '../lib/cache';

export function useActivities() {
  const { activities, loading, errors } = useData();
  return { data: activities, loading: loading.activities, error: errors.activities };
}

export function useAllActivities() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [count, setCount] = useState(0);

  const refetch = useCallback(async (force = false) => {
    setLoading(true);
    try {
      if (force) {
        localCache.delete('activities-all');
      }
      const activitiesList = await fetchWithCache('activities-all', async () => {
        const { data: res, error } = await supabase
          .from('activities')
          .select('*')
          .order('sort_order', { ascending: true });
        if (error) throw error;
        return res || [];
      });
      setData(activitiesList);
      setCount(activitiesList.length);
      setError(null);
    } catch (err) {
      console.error('Error fetching admin activities:', err);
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
