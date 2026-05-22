import { useState, useEffect, useCallback } from 'react';
import { fetchProducts } from '../services/dummyjson';

export const useProducts = (initialLimit = 10) => {
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [skip, setSkip] = useState(0);
  const limit = initialLimit;

  const load = useCallback(async () => {
    try {
      setLoading(true);
      const data = await fetchProducts(limit, skip, search);
      setProducts(data.products || []);
      setTotal(data.total || 0);
      setError(null);
    } catch {
      setError('Failed to load products');
    } finally {
      setLoading(false);
    }
  }, [limit, skip, search]);

  useEffect(() => {
    const timer = setTimeout(load, search ? 300 : 0);
    return () => clearTimeout(timer);
  }, [load, search]);

  return { products, total, loading, error, search, setSearch, skip, setSkip, limit };
};
