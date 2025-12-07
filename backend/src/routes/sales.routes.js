const express = require('express');
const router = express.Router();
const salesController = require('../controllers/sales.controller');

// GET /api/sales
router.get('/', salesController.getSales);

module.exports = router;
