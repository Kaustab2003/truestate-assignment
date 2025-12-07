function applyPagination(data, page = 1, pageSize = 10) {
  const total = data.length;
  const safePageSize = pageSize > 0 ? pageSize : 10;
  const safePage = page > 0 ? page : 1;

  const start = (safePage - 1) * safePageSize;
  const end = start + safePageSize;

  const pageData = data.slice(start, end);

  return {
    pageData,
    total,
    page: safePage,
    pageSize: safePageSize
  };
}

module.exports = { applyPagination };
