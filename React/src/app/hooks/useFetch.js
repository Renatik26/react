import { useEffect, useState } from 'react';

export const useFetch = (fetchFn) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const result = await fetchFn();
        setData(result);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [fetchFn]);

  return { data, loading };
};