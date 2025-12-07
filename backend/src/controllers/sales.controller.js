const salesService = require('../services/sales.service');

function parseMultiParam(param) {
  if (!param) return [];
  if (Array.isArray(param)) return param;
  return String(param)
    .split(',')
    .map(v => v.trim())
    .filter(Boolean);
}

exports.getSales = async (req, res) => {
  try {
    const {
      search,
      page = '1',
      pageSize = '10',
      sort, // "date_desc", "quantity_asc", "name_asc"
      minAge,
      maxAge,
      startDate,
      endDate
    } = req.query;

    const filters = {
      regions: parseMultiParam(req.query.region),
      genders: parseMultiParam(req.query.gender),
      categories: parseMultiParam(req.query.category),
      tags: parseMultiParam(req.query.tags),
      paymentMethods: parseMultiParam(req.query.paymentMethod),
      minAge: minAge ? Number(minAge) : undefined,
      maxAge: maxAge ? Number(maxAge) : undefined,
      startDate: startDate || undefined,
      endDate: endDate || undefined
    };

    const options = {
      search: search || '',
      page: Number(page) || 1,
      pageSize: Number(pageSize) || 10,
      sort: sort || 'date_desc',
      filters
    };

    const result = await salesService.getSales(options);
    res.json(result);
  } catch (err) {
    console.error('Error in getSales:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};
