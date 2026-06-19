import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { useData } from '../contexts/DataContext';
import { fetchWithCache, localCache } from '../lib/cache';

export function useNews(limit = null) {
  const { news, loading, errors } = useData();
  const data = limit ? news.slice(0, limit) : news;
  return { data, loading: loading.news, error: errors.news };
}

export function useAllNews() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [count, setCount] = useState(0);

  const refetch = useCallback(async (force = false) => {
    setLoading(true);
    try {
      if (force) {
        localCache.delete('news-all');
      }
      const newsList = await fetchWithCache('news-all', async () => {
        const { data: res, error } = await supabase
          .from('news')
          .select('*')
          .order('published_at', { ascending: false });
        if (error) throw error;
        return res || [];
      });
      setData(newsList);
      setCount(newsList.length);
      setError(null);
    } catch (err) {
      console.error('Error fetching admin news:', err);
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
