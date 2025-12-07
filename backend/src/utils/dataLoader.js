const fs = require('fs');
const path = require('path');
const csv = require('csv-parser');

let cachedData = null;

/**
 * Normalize one CSV row to our internal Sale shape
 */
function normalizeRow(row) {
  const toNumber = v => {
    const n = Number(String(v).trim() || 0);
    return Number.isNaN(n) ? 0 : n;
  };

  const parseTags = v => {
    if (!v) return [];
    return String(v)
      .split(/[;,]/)
      .map(t => t.trim())
      .filter(Boolean);
  };

  return {
    customerId: row['Customer ID'] || '',
    customerName: row['Customer Name'] || '',
    phoneNumber: row['Phone Number'] || '',
    gender: row['Gender'] || '',
    age: toNumber(row['Age']),
    region: row['Customer Region'] || '',
    customerType: row['Customer Type'] || '',

    productId: row['Product ID'] || '',
    productName: row['Product Name'] || '',
    brand: row['Brand'] || '',
    productCategory: row['Product Category'] || '',
    tags: parseTags(row['Tags']),

    quantity: toNumber(row['Quantity']),
    unitPrice: toNumber(row['Price per Unit']),
    discountPercent: toNumber(row['Discount Percentage']),
    totalAmount: toNumber(row['Total Amount']),
    finalAmount: toNumber(row['Final Amount']),

    date: row['Date'] || '',
    paymentMethod: row['Payment Method'] || '',
    orderStatus: row['Order Status'] || '',
    deliveryType: row['Delivery Type'] || '',

    storeId: row['Store ID'] || '',
    storeLocation: row['Store Location'] || '',
    salespersonId: row['Salesperson ID'] || '',
    employeeName: row['Employee Name'] || ''
  };
}

/**
 * Load CSV once into memory using csv-parser
 */
async function loadSalesData() {
  if (cachedData) return cachedData;

  const filePath = path.join(__dirname, '..', 'data', 'truestate_assignment_dataset.csv');

  // Check if file exists
  if (!fs.existsSync(filePath)) {
    throw new Error(`CSV file not found at: ${filePath}. Please ensure the dataset is placed in the correct location.`);
  }

  return new Promise((resolve, reject) => {
    const rows = [];
    fs.createReadStream(filePath)
      .pipe(csv())
      .on('data', (row) => {
        try {
          rows.push(normalizeRow(row));
        } catch (err) {
          console.warn('Failed to normalize row:', err.message);
        }
      })
      .on('end', () => {
        cachedData = rows;
        console.log(`Successfully loaded ${rows.length} sales records`);
        resolve(cachedData);
      })
      .on('error', (err) => {
        console.error('Error loading CSV:', err);
        reject(new Error(`Failed to load CSV: ${err.message}`));
      });
  });
}

module.exports = { loadSalesData };
