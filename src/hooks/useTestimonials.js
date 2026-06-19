import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { useData } from '../contexts/DataContext';
import { fetchWithCache, localCache } from '../lib/cache';

export function useTestimonials() {
  const { testimonials, loading, errors } = useData();
  return { data: testimonials, loading: loading.testimonials, error: errors.testimonials };
}

export function useAllTestimonials() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const refetch = useCallback(async (force = false) => {
    setLoading(true);
    try {
      if (force) {
        localCache.delete('testimonials-all');
      }
      const testimonialsList = await fetchWithCache('testimonials-all', async () => {
        const { data: res, error } = await supabase
          .from('testimonials')
          .select('*')
          .order('sort_order', { ascending: true });
        if (error) throw error;
        return res || [];
      });
      setData(testimonialsList);
      setError(null);
    } catch (err) {
      console.error('Error fetching admin testimonials:', err);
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
