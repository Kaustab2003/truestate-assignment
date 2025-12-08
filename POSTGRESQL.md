# PostgreSQL Setup Guide

This project supports **both CSV and PostgreSQL** as data sources. PostgreSQL provides better performance, scalability, and query capabilities for large datasets.

## 🎯 Quick Start

### Option 1: Use CSV (Default - No Setup Required)
The project works out-of-the-box with CSV. No database installation needed.

### Option 2: Use PostgreSQL (Recommended for Production)
Follow the steps below to set up PostgreSQL.

---

## 📦 PostgreSQL Installation

### Windows

**Option A: PostgreSQL Installer**
1. Download from: https://www.postgresql.org/download/windows/
2. Run the installer (select PostgreSQL 12+ and pgAdmin 4)
3. Set a password for the `postgres` user during installation
4. Default port: 5432

**Option B: Using Chocolatey**
```powershell
choco install postgresql
```

### macOS
```bash
# Using Homebrew
brew install postgresql
brew services start postgresql
```

### Linux (Ubuntu/Debian)
```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql
sudo systemctl enable postgresql
```

---

## 🔧 Database Setup

### Step 1: Create Database

**Using psql CLI:**
```bash
# Connect to PostgreSQL
psql -U postgres

# In psql prompt:
CREATE DATABASE retail_sales;
\c retail_sales
\q
```

**Using pgAdmin (GUI):**
1. Open pgAdmin 4
2. Connect to PostgreSQL server
3. Right-click "Databases" → Create → Database
4. Name: `retail_sales`

### Step 2: Run Schema Migration

```bash
# Navigate to backend
cd backend

# Run schema creation (Windows PowerShell)
$env:PGPASSWORD="your_password"; psql -U postgres -d retail_sales -f src/db/schema.sql

# Or on Linux/Mac
PGPASSWORD=your_password psql -U postgres -d retail_sales -f src/db/schema.sql
```

This creates the `sales` table with proper indexes.

### Step 3: Configure Environment

1. Copy `.env.example` to `.env`:
   ```bash
   cd backend
   cp .env.example .env
   ```

2. Edit `.env` and configure PostgreSQL:
   ```env
   DATA_SOURCE=postgres
   
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=retail_sales
   DB_USER=postgres
   DB_PASSWORD=your_password_here
   DB_SSL=false
   ```

### Step 4: Import CSV Data to PostgreSQL

```bash
# Ensure you have the CSV file
# Place it at: backend/src/data/truestate_assignment_dataset.csv

# Run import script
cd backend
node src/scripts/importCsvToDb.js
```

**What this does:**
- Reads the CSV file
- Parses and validates each row
- Inserts data into PostgreSQL in batches
- Creates indexes for optimal query performance
- Shows progress and statistics

**Expected output:**
```
📁 Reading CSV file...
✓ Database connection established

🗑️  Clearing existing data...
✓ Table cleared

📊 Starting import...
   Imported 10,000 records...
   Imported 20,000 records...
   ...
   Imported 1,000,000 records...

✅ Import completed!
   Successfully imported: 1,000,000 records
   Duration: 45.3s
   Speed: 22,075 records/sec

📊 Database now contains: 1,000,000 records
```

---

## 🚀 Running the Application

### With PostgreSQL
```bash
cd backend
npm start
```

**You'll see:**
```
📊 Data Source: POSTGRES
🔍 Attempting PostgreSQL connection...
✓ PostgreSQL connection successful
✓ Loaded 1000000 sales records from PostgreSQL
Backend server running on http://localhost:4000
```

### With CSV (Fallback)
If PostgreSQL connection fails or `DATA_SOURCE=csv`:
```
📊 Data Source: CSV
📁 Loading from CSV file...
✓ Successfully loaded 1000000 sales records from CSV
Backend server running on http://localhost:4000
```

---

## 🎯 Switching Between CSV and PostgreSQL

### Use CSV:
```env
# backend/.env
DATA_SOURCE=csv
```

### Use PostgreSQL:
```env
# backend/.env
DATA_SOURCE=postgres
DB_HOST=localhost
DB_PORT=5432
DB_NAME=retail_sales
DB_USER=postgres
DB_PASSWORD=your_password
```

**Automatic Fallback:**
If PostgreSQL fails to connect, the system automatically falls back to CSV.

---

## 📊 Performance Comparison

| Feature | CSV | PostgreSQL |
|---------|-----|------------|
| **Setup** | ✅ Instant | ⚠️ Requires installation |
| **Query Speed** | 🐌 Slow (in-memory filter) | ⚡ Fast (indexed queries) |
| **Memory Usage** | 🔴 High (~1GB for 1M records) | 🟢 Low (~100MB) |
| **Scalability** | ❌ Limited | ✅ Excellent |
| **Concurrent Users** | ❌ Poor | ✅ Excellent |
| **Data Persistence** | ✅ File-based | ✅ Database |
| **Complex Queries** | ❌ Limited | ✅ Full SQL power |

**Recommendation:**
- **Development/Testing**: CSV (quick setup)
- **Production/Deployment**: PostgreSQL (better performance)

---

## 🔍 Verifying Setup

### Check Database Connection
```bash
cd backend
node -e "const db = require('./src/config/database'); db.testConnection().then(() => process.exit(0))"
```

### Query Database Directly
```bash
# Count records
psql -U postgres -d retail_sales -c "SELECT COUNT(*) FROM sales;"

# Sample data
psql -U postgres -d retail_sales -c "SELECT customer_name, product_name, final_amount FROM sales LIMIT 5;"

# Check indexes
psql -U postgres -d retail_sales -c "\d+ sales"
```

### Test API with PostgreSQL
```bash
# Health check
curl http://localhost:4000/health

# Get sales data
curl "http://localhost:4000/api/sales?page=1&pageSize=5"

# Search
curl "http://localhost:4000/api/sales?search=clothing&page=1"
```

---

## 🐛 Troubleshooting

### Connection Failed

**Error:** `connection refused` or `ECONNREFUSED`

**Solution:**
1. Check PostgreSQL is running:
   ```bash
   # Windows
   Get-Service postgresql*
   
   # Linux/Mac
   sudo systemctl status postgresql
   ```

2. Verify port and host in `.env`

3. Check firewall allows port 5432

### Authentication Failed

**Error:** `password authentication failed`

**Solution:**
1. Verify password in `.env` matches PostgreSQL user password
2. Reset password:
   ```bash
   psql -U postgres
   ALTER USER postgres PASSWORD 'new_password';
   ```

### Import Script Fails

**Error:** `CSV file not found`

**Solution:**
Place CSV at: `backend/src/data/truestate_assignment_dataset.csv`

**Error:** `relation "sales" does not exist`

**Solution:**
Run schema first: `psql -U postgres -d retail_sales -f src/db/schema.sql`

### Out of Memory During Import

**Solution:**
The import script uses batching (1000 records/batch). If still failing:
1. Increase PostgreSQL memory: Edit `postgresql.conf`
   ```
   shared_buffers = 256MB
   work_mem = 16MB
   ```
2. Restart PostgreSQL

---

## 🎓 Advanced Topics

### Remote PostgreSQL (Cloud)

Works with cloud PostgreSQL services:
- **Amazon RDS**
- **Google Cloud SQL**
- **Azure Database for PostgreSQL**
- **Heroku Postgres**
- **ElephantSQL**

Example `.env` for remote database:
```env
DATA_SOURCE=postgres
DB_HOST=mydb.postgres.database.azure.com
DB_PORT=5432
DB_NAME=retail_sales
DB_USER=adminuser@mydb
DB_PASSWORD=secure_password
DB_SSL=true
```

### Connection Pooling

Configured in `src/config/database.js`:
```javascript
DB_MAX_CONNECTIONS=20      # Max connections in pool
DB_IDLE_TIMEOUT=30000      # Close idle connections after 30s
DB_CONNECTION_TIMEOUT=2000 # Timeout for new connections
```

### Indexes and Performance

The schema includes optimized indexes:
- `idx_sales_customer_name` - Fast customer search
- `idx_sales_product_name` - Fast product search
- `idx_sales_date` - Date range queries
- `idx_sales_tags` - GIN index for array search

Add custom indexes for your use case:
```sql
CREATE INDEX idx_custom ON sales(column_name);
```

### Backup and Restore

**Backup:**
```bash
pg_dump -U postgres retail_sales > backup.sql
```

**Restore:**
```bash
psql -U postgres -d retail_sales < backup.sql
```

---

## 📚 Additional Resources

- [PostgreSQL Official Docs](https://www.postgresql.org/docs/)
- [node-postgres (pg) Documentation](https://node-postgres.com/)
- [pgAdmin Documentation](https://www.pgadmin.org/docs/)

---

For more information, see the main [README.md](../README.md)
