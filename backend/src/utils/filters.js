function applySearch(data, search) {
  if (!search) return data;

  const needle = search.toLowerCase();

  return data.filter(row => {
    const customerName = (row.customerName || '').toLowerCase();
    const phone = String(row.phoneNumber || '');
    const productName = (row.productName || '').toLowerCase();
    const productCategory = (row.productCategory || '').toLowerCase();
    const brand = (row.brand || '').toLowerCase();
    const customerId = (row.customerId || '').toLowerCase();
    
    return customerName.includes(needle) || 
           phone.includes(needle) || 
           productName.includes(needle) ||
           productCategory.includes(needle) ||
           brand.includes(needle) ||
           customerId.includes(needle);
  });
}

function applyFilters(data, filters) {
  if (!filters) return data;

  const {
    regions = [],
    genders = [],
    categories = [],
    tags = [],
    paymentMethods = [],
    minAge,
    maxAge,
    startDate,
    endDate
  } = filters;

  const start = startDate ? new Date(startDate) : null;
  const end = endDate ? new Date(endDate) : null;

  return data.filter(row => {
    // Customer Region
    if (regions.length && !regions.includes(row.region)) return false;

    // Gender
    if (genders.length && !genders.includes(row.gender)) return false;

    // Product Category
    if (categories.length && !categories.includes(row.productCategory)) {
      return false;
    }

    // Payment Method
    if (paymentMethods.length && !paymentMethods.includes(row.paymentMethod)) {
      return false;
    }

    // Tags
    if (tags.length) {
      const rowTags = Array.isArray(row.tags) ? row.tags : [];
      const hasAnyTag = rowTags.some(t => tags.includes(t));
      if (!hasAnyTag) return false;
    }

    // Age Range – invalid numeric ranges: if minAge > maxAge we treat as no results
    if (typeof minAge === 'number' && typeof maxAge === 'number' && minAge > maxAge) {
      return false;
    }
    if (typeof minAge === 'number' && row.age < minAge) return false;
    if (typeof maxAge === 'number' && row.age > maxAge) return false;

    // Date Range
    if (start || end) {
      const rowDate = new Date(row.date);
      if (start && rowDate < start) return false;
      if (end && rowDate > end) return false;
    }

    return true;
  });
}

module.exports = { applySearch, applyFilters };
