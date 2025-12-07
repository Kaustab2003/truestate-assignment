const API_BASE_URL = 'http://localhost:4000';

export async function fetchSales(params = {}, init = {}) {
  const url = new URL(`${API_BASE_URL}/api/sales`);

  if (params.search) url.searchParams.set('search', params.search);
  url.searchParams.set('page', params.page || 1);
  url.searchParams.set('pageSize', params.pageSize || 10);

  if (params.sort) url.searchParams.set('sort', params.sort);

  const { filters = {} } = params;

  const appendMulti = (key, values) => {
    if (!Array.isArray(values)) return;
    values.forEach(v => {
      if (v) url.searchParams.append(key, v);
    });
  };

  appendMulti('region', filters.regions);
  appendMulti('gender', filters.genders);
  appendMulti('category', filters.categories);
  appendMulti('tags', filters.tags);
  appendMulti('paymentMethod', filters.paymentMethods);

  if (filters.minAge) url.searchParams.set('minAge', filters.minAge);
  if (filters.maxAge) url.searchParams.set('maxAge', filters.maxAge);
  if (filters.startDate) url.searchParams.set('startDate', filters.startDate);
  if (filters.endDate) url.searchParams.set('endDate', filters.endDate);

  const res = await fetch(url.toString(), { signal: init && init.signal });

  if (!res.ok) {
    throw new Error(`API error: ${res.status}`);
  }

  return res.json();
}

export default { fetchSales };
