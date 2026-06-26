const express = require('express');
const router = express.Router();
const { getPrice, search } = require('../controllers/stockController');
const { protect } = require('../middleware/authMiddleware');

router.get('/search', protect, search);
router.get('/:symbol', protect, getPrice);

module.exports = router;