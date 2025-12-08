# 🛒 Retail Sales Management System

A modern, full-stack web application for managing and analyzing retail sales data with advanced search, filtering, and visualization capabilities. Built with React and Node.js, featuring a sleek UI with aesthetic animations and effects.

[![React](https://img.shields.io/badge/React-18.3.1-61DAFB?logo=react)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-18+-339933?logo=node.js)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-4.21.2-000000?logo=express)](https://expressjs.com/)
[![Vite](https://img.shields.io/badge/Vite-5.4.21-646CFF?logo=vite)](https://vitejs.dev/)

## ✨ Features

### 🔍 Advanced Search
- **Multi-field search** across customer names, product names, categories, brands, IDs, and phone numbers
- **Real-time debounced search** for optimal performance
- **Case-insensitive matching** for better user experience
- Search across 1,000,000+ records instantly

### 🎯 Powerful Filtering
- **Customer Filters**: Region, Gender, Age Range
- **Product Filters**: Category, Tags, Brand
- **Transaction Filters**: Payment Method, Order Status, Date Range
- **Multi-select support** with dynamic filter combinations
- **Filter persistence** across pagination and sorting

### 📊 Smart Sorting
- Sort by Date (Newest/Oldest)
- Sort by Amount (Highest/Lowest)
- Sort by Quantity (Most/Least)
- Sort by Customer Name (A-Z/Z-A)
- Maintains search and filter state

### 📄 Efficient Pagination
- Clean pagination controls with page numbers
- Configurable page size (default: 10 items)
- Total record count display
- Navigation preserves all active filters and search

### 🎨 Modern UI/UX
- **Aesthetic Design**: Gradient backgrounds, glass-morphism effects, smooth transitions
- **Animated Elements**: Scroll reveal animations, hover effects, loading states
- **Responsive Layout**: Mobile-first design that works on all devices
- **Interactive Components**: Dynamic search bar, filter chips, table row highlights
- **Loading States**: Skeleton screens and progress indicators
- **Error Handling**: User-friendly error messages and fallbacks

## 💾 Data Source Options

This project supports **dual data sources**:

### 📁 CSV Mode (Default)
- ✅ No database setup required
- ✅ Works out of the box
- ⚠️ High memory usage (~1GB for 1M records)
- ⚠️ Slower queries on large datasets

### 🐘 PostgreSQL Mode (Recommended for Production)
- ✅ Better performance with indexed queries
- ✅ Lower memory footprint
- ✅ Scales better for concurrent users
- ✅ Full SQL query capabilities
- ⚠️ Requires PostgreSQL installation

**Quick Switch:**
```env
# Use CSV (default)
DATA_SOURCE=csv

# Use PostgreSQL
DATA_SOURCE=postgres
DB_HOST=localhost
DB_NAME=retail_sales
DB_USER=postgres
DB_PASSWORD=your_password
```

📖 **Full PostgreSQL setup guide:** [POSTGRESQL.md](POSTGRESQL.md)

## 🏗️ Architecture

### Backend (Node.js + Express)
```
backend/
├── src/
│   ├── controllers/     # Request handlers
│   ├── services/        # Business logic
│   ├── routes/          # API endpoints
│   ├── utils/           # Helper functions
│   │   ├── dataLoader.js    # CSV parsing & caching
│   │   ├── filters.js       # Search & filter logic
│   │   ├── sorting.js       # Sorting utilities
│   │   └── pagination.js    # Pagination helper
│   ├── data/            # CSV dataset
│   └── index.js         # Server entry point
└── package.json
```

### Frontend (React + Vite)
```
frontend/
├── src/
│   ├── components/      # React components
│   │   ├── SearchBar.jsx
│   │   ├── FilterPanel.jsx
│   │   ├── SortDropdown.jsx
│   │   ├── TransactionTable.jsx
│   │   └── PaginationControls.jsx
│   ├── hooks/           # Custom React hooks
│   │   └── useSalesQuery.jsx
│   ├── services/        # API client
│   │   └── apiClient.js
│   ├── styles/          # Component CSS files
│   ├── utils/           # Utility functions
│   │   └── animations.js
│   ├── App.jsx          # Main app component
│   └── main.jsx         # Entry point
└── package.json
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ (18+ recommended)
- npm or yarn
- Git

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/Kaustab2003/truestate-assignment.git
cd truestate-assignment
```

2. **⚠️ Setup Data Source**
   
   **Option A: CSV Mode (Quick Start)**
   - Download `truestate_assignment_dataset.csv` from your assignment source
   - Place it at: `backend/src/data/truestate_assignment_dataset.csv`
   - See [DATASET.md](DATASET.md) for details
   
   **Option B: PostgreSQL Mode (Recommended)**
   - Install PostgreSQL
   - Create database and run schema
   - Import CSV data to database
   - See [POSTGRESQL.md](POSTGRESQL.md) for complete setup guide

3. **Install Backend Dependencies**
```bash
cd backend
npm install
```

4. **Install Frontend Dependencies**
```bash
cd ../frontend
npm install
```

### Running the Application

#### Option 1: Two Separate Terminals (Recommended)

**Terminal 1 - Backend:**
```bash
cd backend
npm start
# Server will run on http://localhost:4000
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
# App will run on http://localhost:5173
```

#### Option 2: PowerShell Background Jobs

```powershell
# Start both servers in background
Start-Job -ScriptBlock { Set-Location "backend"; npm start }
Start-Job -ScriptBlock { Set-Location "frontend"; npm run dev }

# Check job status
Get-Job

# Stop jobs when done
Get-Job | Stop-Job
```

### Verification

1. **Backend Health Check:**
   - Open: `http://localhost:4000/health`
   - Should return: `{"status":"ok","timestamp":"..."}`

2. **API Test:**
   ```powershell
   Invoke-RestMethod -Uri 'http://localhost:4000/api/sales?page=1&pageSize=5'
   ```

3. **Frontend:**
   - Open browser: `http://localhost:5173`
   - You should see the Retail Sales Management dashboard

## 📖 API Documentation

### Base URL
```
http://localhost:4000/api/sales
```

### Endpoints

#### GET `/api/sales`
Retrieve paginated sales data with optional search, filters, and sorting.

**Query Parameters:**
| Parameter | Type | Description | Example |
|-----------|------|-------------|---------|
| `search` | string | Search across multiple fields | `clothing` |
| `page` | number | Page number (default: 1) | `2` |
| `pageSize` | number | Items per page (default: 10) | `20` |
| `sort` | string | Sort order | `date_desc` |
| `region` | string[] | Filter by customer regions | `North,South` |
| `gender` | string[] | Filter by gender | `Male,Female` |
| `category` | string[] | Filter by product category | `Electronics` |
| `tags` | string[] | Filter by product tags | `wireless,smart` |
| `paymentMethod` | string[] | Filter by payment type | `UPI,Card` |
| `minAge` | number | Minimum customer age | `18` |
| `maxAge` | number | Maximum customer age | `65` |
| `startDate` | string | Start date (YYYY-MM-DD) | `2023-01-01` |
| `endDate` | string | End date (YYYY-MM-DD) | `2023-12-31` |

**Response:**
```json
{
  "data": [
    {
      "customerId": "CUST-12345",
      "customerName": "John Doe",
      "phoneNumber": "9876543210",
      "gender": "Male",
      "age": 32,
      "region": "North",
      "customerType": "Loyal",
      "productId": "PROD-5678",
      "productName": "Smartwatch",
      "brand": "TechPulse",
      "productCategory": "Electronics",
      "tags": ["gadgets", "wireless"],
      "quantity": 2,
      "unitPrice": 3500,
      "discountPercent": 10,
      "totalAmount": 7000,
      "finalAmount": 6300,
      "date": "2023-09-15",
      "paymentMethod": "UPI",
      "orderStatus": "Completed",
      "deliveryType": "Express",
      "storeId": "ST-001",
      "storeLocation": "Delhi",
      "salespersonId": "EMP-123",
      "employeeName": "Jane Smith"
    }
  ],
  "total": 1000000,
  "page": 1,
  "pageSize": 10
}
```

## 💡 Usage Examples

### Search Examples
```bash
# Search for clothing products
http://localhost:4000/api/sales?search=clothing

# Search by customer name
http://localhost:4000/api/sales?search=neha

# Search by brand
http://localhost:4000/api/sales?search=techpulse
```

### Filter Examples
```bash
# Filter by region and gender
http://localhost:4000/api/sales?region=North&gender=Female

# Filter by category and payment method
http://localhost:4000/api/sales?category=Electronics&paymentMethod=UPI

# Filter by age range
http://localhost:4000/api/sales?minAge=25&maxAge=40
```

### Sorting Examples
```bash
# Sort by newest first
http://localhost:4000/api/sales?sort=date_desc

# Sort by highest amount
http://localhost:4000/api/sales?sort=amount_desc

# Sort by customer name A-Z
http://localhost:4000/api/sales?sort=name_asc
```

### Combined Example
```bash
# Search + Filter + Sort + Paginate
http://localhost:4000/api/sales?search=smartwatch&region=North&category=Electronics&sort=amount_desc&page=1&pageSize=20
```

## 🎨 UI Features

### Search Bar
- **Debounced input** (300ms delay) to reduce API calls
- **Loading indicator** while fetching results
- **Disabled state** during data loading
- **Clear button** to reset search

### Filter Panel
- **Collapsible sections** for better organization
- **Checkbox groups** for multi-select filters
- **Range inputs** for age filtering
- **Date pickers** for date range
- **Clear all filters** button
- **Visual feedback** for active filters

### Transaction Table
- **Responsive design** with horizontal scroll on mobile
- **Alternating row colors** for readability
- **Hover effects** with smooth transitions
- **Formatted currency** display
- **Status badges** with color coding
- **Loading skeleton** during data fetch

### Pagination
- **Previous/Next** navigation buttons
- **Page number display** (current/total)
- **Disabled states** for edge cases
- **Smooth transitions** between pages

## 🛠️ Tech Stack Details

### Backend
- **Node.js** - JavaScript runtime
- **Express** - Web framework
- **PostgreSQL / CSV** - Dual data source support
- **pg** - PostgreSQL client
- **csv-parser** - CSV file parsing
- **dotenv** - Environment configuration
- **cors** - Cross-origin resource sharing

### Frontend
- **React 18** - UI library
- **Vite** - Build tool & dev server
- **Custom CSS** - Styling with modern effects
- **Fetch API** - HTTP client

### Development
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **Git** - Version control

## 📦 Dependencies

### Backend (`backend/package.json`)
```json
{
  "dependencies": {
    "express": "^4.21.2",
    "cors": "^2.8.5",
    "csv-parser": "^3.0.0"
  }
}
```

### Frontend (`frontend/package.json`)
```json
{
  "dependencies": {
    "react": "^18.3.1",
    "react-dom": "^18.3.1"
  },
  "devDependencies": {
    "vite": "^5.4.21",
    "@vitejs/plugin-react": "^4.3.4"
  }
}
```

## 🐛 Troubleshooting

### Backend Issues

**Problem:** `CSV file not found`
```bash
# Solution: Verify file location
ls backend/src/data/truestate_assignment_dataset.csv
```

**Problem:** `Port 4000 already in use`
```bash
# Solution: Kill existing process or use different port
PORT=5000 npm start
```

**Problem:** `Module not found`
```bash
# Solution: Reinstall dependencies
cd backend
rm -rf node_modules package-lock.json
npm install
```

### Frontend Issues

**Problem:** `Failed to fetch / ERR_CONNECTION_REFUSED`
- Ensure backend is running on port 4000
- Check `frontend/src/services/apiClient.js` has correct API URL

**Problem:** `Vite CJS deprecation warning`
- This is a warning, not an error. App will still work.
- Update to latest Vite version to resolve.

**Problem:** `Page shows no data`
- Open browser console (F12) and check for errors
- Verify backend API returns data: `http://localhost:4000/api/sales`
- Check network tab for failed requests

### Common Solutions

```bash
# Clear npm cache
npm cache clean --force

# Check Node version
node -v  # Should be 16+

# Restart both servers
# Kill all node processes
Get-Process node | Stop-Process -Force

# Start fresh
cd backend && npm start
cd frontend && npm run dev
```

## 🚀 Deployment

### Backend Deployment (Example: Heroku)
```bash
# Install Heroku CLI
npm install -g heroku

# Login and create app
heroku login
heroku create your-app-name

# Set environment variables
heroku config:set NODE_ENV=production

# Deploy
git push heroku main
```

### Frontend Deployment (Example: Vercel)
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
cd frontend
vercel

# Set API URL environment variable
vercel env add VITE_API_URL
```

## 📝 License

This project is created for the TruEstate assignment.

## 👤 Author

**Kaustab Das**
- GitHub: [@Kaustab2003](https://github.com/Kaustab2003)

## 🙏 Acknowledgments

- TruEstate for the assignment and dataset
- React and Node.js communities for excellent documentation
- All open-source contributors

---

Made with ❤️ by Kaustab Das
