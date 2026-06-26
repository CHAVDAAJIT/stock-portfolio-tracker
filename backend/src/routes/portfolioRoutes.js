const express = require('express');
const router = express.Router();
const { getPortfolio, addStock, removeStock } = require('../controllers/portfolioController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', protect, getPortfolio);
router.post('/', protect, addStock);
router.delete('/:id', protect, removeStock);

module.exports = router;