const { Pool } = require('pg');
require('dotenv').config();

let pool = null;

/**
 * Get database configuration from environment variables
 */
function getDbConfig() {
  return {
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432', 10),
    database: process.env.DB_NAME || 'retail_sales',
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || '',
    ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : false,
    max: parseInt(process.env.DB_MAX_CONNECTIONS || '20', 10),
    idleTimeoutMillis: parseInt(process.env.DB_IDLE_TIMEOUT || '30000', 10),
    connectionTimeoutMillis: parseInt(process.env.DB_CONNECTION_TIMEOUT || '2000', 10),
  };
}

/**
 * Initialize PostgreSQL connection pool
 */
function initPool() {
  if (!pool) {
    pool = new Pool(getDbConfig());
    
    pool.on('error', (err) => {
      console.error('Unexpected error on idle PostgreSQL client', err);
    });
  }
  return pool;
}

/**
 * Get the connection pool (creates if doesn't exist)
 */
function getPool() {
  return pool || initPool();
}

/**
 * Test database connection
 */
async function testConnection() {
  try {
    const client = await getPool().connect();
    await client.query('SELECT NOW()');
    client.release();
    console.log('✓ PostgreSQL connection successful');
    return true;
  } catch (err) {
    console.error('✗ PostgreSQL connection failed:', err.message);
    return false;
  }
}

/**
 * Close all database connections
 */
async function closePool() {
  if (pool) {
    await pool.end();
    pool = null;
    console.log('PostgreSQL pool closed');
  }
}

/**
 * Execute a query with parameters
 */
async function query(text, params) {
  const start = Date.now();
  try {
    const res = await getPool().query(text, params);
    const duration = Date.now() - start;
    if (process.env.NODE_ENV === 'development') {
      console.log('Executed query', { text, duration, rows: res.rowCount });
    }
    return res;
  } catch (err) {
    console.error('Database query error:', err);
    throw err;
  }
}

module.exports = {
  getPool,
  initPool,
  testConnection,
  closePool,
  query,
  getDbConfig,
};
