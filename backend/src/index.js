const express = require('express');
const cors = require('cors');
const salesRoutes = require('./routes/sales.routes');
const { loadSalesData } = require('./utils/dataLoader');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.use('/api/sales', salesRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'Sales API is running' });
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Preload data on startup and start server
loadSalesData()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Backend server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to load sales data on startup:', err.message);
    console.error('Please ensure the CSV file is in the correct location: backend/src/data/truestate_assignment_dataset.csv');
    process.exit(1);
  });
