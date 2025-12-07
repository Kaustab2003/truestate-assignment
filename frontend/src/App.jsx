import { useEffect, useRef } from 'react';
import SearchBar from './components/SearchBar';
import FilterPanel from './components/FilterPanel';
import SortDropdown from './components/SortDropdown';
import TransactionTable from './components/TransactionTable';
import PaginationControls from './components/PaginationControls';
import { useSalesQuery } from './hooks/useSalesQuery';
import { addScrollReveal, animateValue } from './utils/animations';

export default function App() {
  const {
    search,
    setSearch,
    filters,
    setFilters,
    sort,
    setSort,
    page,
    setPage,
    data,
    total,
    totalPages,
    loading,
    error
  } = useSalesQuery();

  const totalRef = useRef(null);
  const prevTotal = useRef(total);

  useEffect(() => {
    const cleanup = addScrollReveal();
    return cleanup;
  }, []);

  useEffect(() => {
    if (totalRef.current && total !== prevTotal.current) {
      animateValue(totalRef.current, prevTotal.current, total, 800);
      prevTotal.current = total;
    }
  }, [total]);

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>🛒 Retail Sales Management</h1>
        <p className="header-stats">
          Total Records: <span ref={totalRef} className="animated-count">{total}</span>
        </p>
      </header>

      <div className="reveal-on-scroll">
        <SearchBar value={search} onChange={setSearch} loading={loading} />
      </div>

      <div className="app-layout">
        <div className="reveal-on-scroll">
          <FilterPanel filters={filters} onChange={setFilters} />
        </div>

        <div>
          <div className="reveal-on-scroll">
            <SortDropdown value={sort} onChange={setSort} />
          </div>

          {error && (
            <div className="card error-card reveal-on-scroll" style={{ marginBottom: 16 }}>
              <div className="error-content">
                <span className="error-icon">⚠️</span>
                <p className="error-text">{error}</p>
              </div>
            </div>
          )}

          <div className="reveal-on-scroll">
            <TransactionTable data={data} loading={loading} />
          </div>

          <div className="reveal-on-scroll">
            <PaginationControls
              page={page}
              totalPages={totalPages}
              onPageChange={setPage}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
