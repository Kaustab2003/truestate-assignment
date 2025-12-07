import { useEffect, useState, useCallback } from 'react';
import { fetchSales } from '../services/apiClient';

const DEFAULT_PAGE_SIZE = 10;
const SEARCH_DEBOUNCE_MS = 300;

export function useSalesQuery() {
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [filters, setFilters] = useState({
    regions: [],
    genders: [],
    categories: [],
    tags: [],
    paymentMethods: [],
    minAge: '',
    maxAge: '',
    startDate: '',
    endDate: ''
  });
  const [sort, setSort] = useState('date_desc');
  const [page, setPage] = useState(1);
  const [pageSize] = useState(DEFAULT_PAGE_SIZE);

  const [data, setData] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, SEARCH_DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [search]);

  // Reset page when search/filters/sort change
  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, filters, sort]);

  useEffect(() => {
    const controller = new AbortController();

    const load = async () => {
      try {
        setLoading(true);
        setError('');
        const result = await fetchSales(
          {
            search: debouncedSearch,
            filters,
            sort,
            page,
            pageSize
          },
          { signal: controller.signal }
        );
        setData(result.data || []);
        setTotal(result.total || 0);
      } catch (err) {
        if (err.name !== 'AbortError') {
          console.error(err);
          setError('Failed to load sales data');
        }
      } finally {
        setLoading(false);
      }
    };

    load();

    return () => controller.abort();
  }, [debouncedSearch, filters, sort, page, pageSize]);

  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  return {
    search,
    setSearch,
    filters,
    setFilters,
    sort,
    setSort,
    page,
    setPage,
    pageSize,
    data,
    total,
    totalPages,
    loading,
    error
  };
}

export default useSalesQuery;
