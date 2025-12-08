const fs = require('fs');
const path = require('path');
const csv = require('csv-parser');
const { getPool } = require('../config/database');

/**
 * Import CSV data into PostgreSQL database
 * Usage: node src/scripts/importCsvToDb.js
 */
async function importCsvToDatabase() {
  const csvPath = path.join(__dirname, '..', 'data', 'truestate_assignment_dataset.csv');
  
  if (!fs.existsSync(csvPath)) {
    console.error(`❌ CSV file not found at: ${csvPath}`);
    console.log('Please ensure the dataset is placed in backend/src/data/');
    process.exit(1);
  }

  console.log('📁 Reading CSV file...');
  console.log(`   Path: ${csvPath}`);
  
  const pool = getPool();
  let imported = 0;
  let failed = 0;
  const batchSize = 1000;
  let batch = [];

  try {
    // Test connection
    await pool.query('SELECT 1');
    console.log('✓ Database connection established\n');

    // Clear existing data (optional - comment out to append instead)
    console.log('🗑️  Clearing existing data...');
    await pool.query('TRUNCATE TABLE sales RESTART IDENTITY CASCADE');
    console.log('✓ Table cleared\n');

    console.log('📊 Starting import...\n');
    const startTime = Date.now();

    // Read and import CSV
    await new Promise((resolve, reject) => {
      fs.createReadStream(csvPath)
        .pipe(csv())
        .on('data', (row) => {
          try {
            const record = {
              transaction_id: row['Transaction ID'] || null,
              date: row['Date'] || null,
              customer_id: row['Customer ID'] || '',
              customer_name: row['Customer Name'] || '',
              phone_number: row['Phone Number'] || null,
              gender: row['Gender'] || null,
              age: parseInt(row['Age']) || null,
              region: row['Customer Region'] || null,
              customer_type: row['Customer Type'] || null,
              product_id: row['Product ID'] || '',
              product_name: row['Product Name'] || '',
              brand: row['Brand'] || null,
              product_category: row['Product Category'] || null,
              tags: row['Tags'] ? row['Tags'].split(/[;,]/).map(t => t.trim()).filter(Boolean) : [],
              quantity: parseInt(row['Quantity']) || 1,
              unit_price: parseFloat(row['Price per Unit']) || 0,
              discount_percent: parseFloat(row['Discount Percentage']) || 0,
              total_amount: parseFloat(row['Total Amount']) || 0,
              final_amount: parseFloat(row['Final Amount']) || 0,
              payment_method: row['Payment Method'] || null,
              order_status: row['Order Status'] || null,
              delivery_type: row['Delivery Type'] || null,
              store_id: row['Store ID'] || null,
              store_location: row['Store Location'] || null,
              salesperson_id: row['Salesperson ID'] || null,
              employee_name: row['Employee Name'] || null,
            };

            batch.push(record);

            // Insert batch when it reaches batchSize
            if (batch.length >= batchSize) {
              const currentBatch = [...batch];
              batch = [];
              
              insertBatch(currentBatch, pool)
                .then(count => {
                  imported += count;
                  if (imported % 10000 === 0) {
                    console.log(`   Imported ${imported.toLocaleString()} records...`);
                  }
                })
                .catch(err => {
                  failed += currentBatch.length;
                  console.error(`   ❌ Batch insert failed:`, err.message);
                });
            }
          } catch (err) {
            failed++;
            console.warn(`⚠️  Failed to parse row:`, err.message);
          }
        })
        .on('end', async () => {
          // Insert remaining records
          if (batch.length > 0) {
            try {
              const count = await insertBatch(batch, pool);
              imported += count;
            } catch (err) {
              failed += batch.length;
              console.error(`   ❌ Final batch insert failed:`, err.message);
            }
          }
          resolve();
        })
        .on('error', reject);
    });

    const duration = ((Date.now() - startTime) / 1000).toFixed(2);
    
    console.log('\n✅ Import completed!');
    console.log(`   Successfully imported: ${imported.toLocaleString()} records`);
    if (failed > 0) {
      console.log(`   Failed: ${failed.toLocaleString()} records`);
    }
    console.log(`   Duration: ${duration}s`);
    console.log(`   Speed: ${(imported / parseFloat(duration)).toFixed(0)} records/sec\n`);

    // Show some stats
    const stats = await pool.query('SELECT COUNT(*) as total FROM sales');
    console.log(`📊 Database now contains: ${parseInt(stats.rows[0].total).toLocaleString()} records\n`);

  } catch (err) {
    console.error('❌ Import failed:', err);
    process.exit(1);
  } finally {
    await pool.end();
    console.log('✓ Database connection closed');
  }
}

/**
 * Insert a batch of records
 */
async function insertBatch(records, pool) {
  if (records.length === 0) return 0;

  const values = [];
  const placeholders = [];
  
  records.forEach((record, index) => {
    const offset = index * 24; // 24 fields per record
    placeholders.push(`(
      $${offset + 1}, $${offset + 2}, $${offset + 3}, $${offset + 4}, $${offset + 5},
      $${offset + 6}, $${offset + 7}, $${offset + 8}, $${offset + 9}, $${offset + 10},
      $${offset + 11}, $${offset + 12}, $${offset + 13}, $${offset + 14}, $${offset + 15},
      $${offset + 16}, $${offset + 17}, $${offset + 18}, $${offset + 19}, $${offset + 20},
      $${offset + 21}, $${offset + 22}, $${offset + 23}, $${offset + 24}
    )`);
    
    values.push(
      record.transaction_id, record.date, record.customer_id, record.customer_name,
      record.phone_number, record.gender, record.age, record.region, record.customer_type,
      record.product_id, record.product_name, record.brand, record.product_category,
      record.tags, record.quantity, record.unit_price, record.discount_percent,
      record.total_amount, record.final_amount, record.payment_method, record.order_status,
      record.delivery_type, record.store_id, record.store_location, record.salesperson_id,
      record.employee_name
    );
  });

  const query = `
    INSERT INTO sales (
      transaction_id, date, customer_id, customer_name, phone_number, gender, age,
      region, customer_type, product_id, product_name, brand, product_category, tags,
      quantity, unit_price, discount_percent, total_amount, final_amount, payment_method,
      order_status, delivery_type, store_id, store_location, salesperson_id, employee_name
    ) VALUES ${placeholders.join(', ')}
  `;

  await pool.query(query, values);
  return records.length;
}

// Run import if executed directly
if (require.main === module) {
  importCsvToDatabase()
    .then(() => {
      console.log('✅ All done!');
      process.exit(0);
    })
    .catch((err) => {
      console.error('❌ Fatal error:', err);
      process.exit(1);
    });
}

module.exports = { importCsvToDatabase };
