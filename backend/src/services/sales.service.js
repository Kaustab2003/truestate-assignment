const { loadSalesData, getDataSource } = require('../utils/dataLoader');
const { querySalesFromDb } = require('../utils/dbLoader');
const { applySearch, applyFilters } = require('../utils/filters');
const { applySorting } = require('../utils/sorting');
const { applyPagination } = require('../utils/pagination');

/**
 * Get sales data - uses PostgreSQL direct queries if available,
 * otherwise falls back to in-memory CSV processing
 */
async function getSales(options = {}) {
  // Ensure data is loaded (sets dataSource)
  await loadSalesData();
  const source = getDataSource();

  // Use PostgreSQL direct queries for better performance
  if (source === 'postgres') {
    try {
      return await querySalesFromDb(options);
    } catch (err) {
      console.error('PostgreSQL query failed, falling back to in-memory:', err.message);
      // Fall through to in-memory processing
    }
  }

  // In-memory processing (CSV or PostgreSQL fallback)
  const allSales = await loadSalesData();
  let result = [...allSales];

  // unified pipeline – no duplicate logic
  result = applySearch(result, options.search);
  result = applyFilters(result, options.filters);
  result = applySorting(result, options.sort);

  const { pageData, total, page, pageSize } = applyPagination(
    result,
    options.page,
    options.pageSize
  );

  return {
    data: pageData,
    total,
    page,
    pageSize
  };
}

module.exports = { getSales };
