import { useState, useEffect, useCallback } from 'react';

export function useFetch(url, options = {}) {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(!options.skip);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async () => {
    if (options.skip) return;

    try {
      setIsLoading(true);
      setError(null);

      const response = await fetch(url, {
        method: options.method || 'GET',
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
        ...(options.body && { body: JSON.stringify(options.body) }),
      });

      if (!response.ok) {
        throw new Error(`API Error: ${response.status} ${response.statusText}`);
      }

      const result = await response.json();
      setData(result);
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Unknown error occurred');
      setError(error);
      console.error('[useFetch] Fetch error:', error);
      setData(null);
    } finally {
      setIsLoading(false);
    }
  }, [url, options.method, options.skip, options.headers, options.body]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, isLoading, error };
}