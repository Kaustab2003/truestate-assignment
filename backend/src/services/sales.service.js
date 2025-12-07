const { loadSalesData } = require('../utils/dataLoader');
const { applySearch, applyFilters } = require('../utils/filters');
const { applySorting } = require('../utils/sorting');
const { applyPagination } = require('../utils/pagination');

async function getSales(options = {}) {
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
