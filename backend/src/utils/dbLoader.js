const { query } = require('../config/database');

/**
 * Load all sales data from PostgreSQL
 */
async function loadSalesFromDb() {
  try {
    const result = await query('SELECT * FROM sales ORDER BY date DESC');
    
    // Transform database rows to match CSV format
    const sales = result.rows.map(row => ({
      customerId: row.customer_id,
      customerName: row.customer_name,
      phoneNumber: row.phone_number,
      gender: row.gender,
      age: row.age,
      region: row.region,
      customerType: row.customer_type,
      productId: row.product_id,
      productName: row.product_name,
      brand: row.brand,
      productCategory: row.product_category,
      tags: row.tags || [],
      quantity: row.quantity,
      unitPrice: parseFloat(row.unit_price),
      discountPercent: parseFloat(row.discount_percent),
      totalAmount: parseFloat(row.total_amount),
      finalAmount: parseFloat(row.final_amount),
      date: row.date,
      paymentMethod: row.payment_method,
      orderStatus: row.order_status,
      deliveryType: row.delivery_type,
      storeId: row.store_id,
      storeLocation: row.store_location,
      salespersonId: row.salesperson_id,
      employeeName: row.employee_name,
    }));

    console.log(`✓ Loaded ${sales.length} sales records from PostgreSQL`);
    return sales;
  } catch (err) {
    console.error('Failed to load sales from database:', err.message);
    throw err;
  }
}

/**
 * Search and filter sales using SQL queries (more efficient than in-memory)
 */
async function querySalesFromDb(options = {}) {
  const { search, filters = {}, sort, page = 1, pageSize = 10 } = options;
  
  let whereConditions = [];
  let queryParams = [];
  let paramIndex = 1;

  // Search across multiple fields
  if (search) {
    const searchPattern = `%${search.toLowerCase()}%`;
    whereConditions.push(`(
      LOWER(customer_name) LIKE $${paramIndex} OR
      LOWER(product_name) LIKE $${paramIndex} OR
      LOWER(product_category) LIKE $${paramIndex} OR
      LOWER(brand) LIKE $${paramIndex} OR
      LOWER(customer_id) LIKE $${paramIndex} OR
      phone_number LIKE $${paramIndex}
    )`);
    queryParams.push(searchPattern);
    paramIndex++;
  }

  // Filters
  if (filters.regions && filters.regions.length > 0) {
    whereConditions.push(`region = ANY($${paramIndex})`);
    queryParams.push(filters.regions);
    paramIndex++;
  }

  if (filters.genders && filters.genders.length > 0) {
    whereConditions.push(`gender = ANY($${paramIndex})`);
    queryParams.push(filters.genders);
    paramIndex++;
  }

  if (filters.categories && filters.categories.length > 0) {
    whereConditions.push(`product_category = ANY($${paramIndex})`);
    queryParams.push(filters.categories);
    paramIndex++;
  }

  if (filters.paymentMethods && filters.paymentMethods.length > 0) {
    whereConditions.push(`payment_method = ANY($${paramIndex})`);
    queryParams.push(filters.paymentMethods);
    paramIndex++;
  }

  if (filters.minAge) {
    whereConditions.push(`age >= $${paramIndex}`);
    queryParams.push(parseInt(filters.minAge));
    paramIndex++;
  }

  if (filters.maxAge) {
    whereConditions.push(`age <= $${paramIndex}`);
    queryParams.push(parseInt(filters.maxAge));
    paramIndex++;
  }

  if (filters.startDate) {
    whereConditions.push(`date >= $${paramIndex}`);
    queryParams.push(filters.startDate);
    paramIndex++;
  }

  if (filters.endDate) {
    whereConditions.push(`date <= $${paramIndex}`);
    queryParams.push(filters.endDate);
    paramIndex++;
  }

  // Tags filter (PostgreSQL array overlap)
  if (filters.tags && filters.tags.length > 0) {
    whereConditions.push(`tags && $${paramIndex}`);
    queryParams.push(filters.tags);
    paramIndex++;
  }

  // Build WHERE clause
  const whereClause = whereConditions.length > 0 
    ? `WHERE ${whereConditions.join(' AND ')}`
    : '';

  // Sorting
  let orderBy = 'date DESC'; // default
  if (sort) {
    const sortMap = {
      date_asc: 'date ASC',
      date_desc: 'date DESC',
      amount_asc: 'final_amount ASC',
      amount_desc: 'final_amount DESC',
      quantity_asc: 'quantity ASC',
      quantity_desc: 'quantity DESC',
      name_asc: 'customer_name ASC',
      name_desc: 'customer_name DESC',
    };
    orderBy = sortMap[sort] || orderBy;
  }

  // Count total
  const countQuery = `SELECT COUNT(*) as total FROM sales ${whereClause}`;
  const countResult = await query(countQuery, queryParams);
  const total = parseInt(countResult.rows[0].total);

  // Paginated data
  const offset = (page - 1) * pageSize;
  const dataQuery = `
    SELECT * FROM sales 
    ${whereClause}
    ORDER BY ${orderBy}
    LIMIT $${paramIndex} OFFSET $${paramIndex + 1}
  `;
  queryParams.push(pageSize, offset);
  
  const dataResult = await query(dataQuery, queryParams);
  
  // Transform to match expected format
  const data = dataResult.rows.map(row => ({
    customerId: row.customer_id,
    customerName: row.customer_name,
    phoneNumber: row.phone_number,
    gender: row.gender,
    age: row.age,
    region: row.region,
    customerType: row.customer_type,
    productId: row.product_id,
    productName: row.product_name,
    brand: row.brand,
    productCategory: row.product_category,
    tags: row.tags || [],
    quantity: row.quantity,
    unitPrice: parseFloat(row.unit_price),
    discountPercent: parseFloat(row.discount_percent),
    totalAmount: parseFloat(row.total_amount),
    finalAmount: parseFloat(row.final_amount),
    date: row.date,
    paymentMethod: row.payment_method,
    orderStatus: row.order_status,
    deliveryType: row.delivery_type,
    storeId: row.store_id,
    storeLocation: row.store_location,
    salespersonId: row.salesperson_id,
    employeeName: row.employee_name,
  }));

  return {
    data,
    total,
    page,
    pageSize,
  };
}

module.exports = {
  loadSalesFromDb,
  querySalesFromDb,
};
