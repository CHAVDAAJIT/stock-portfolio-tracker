const { getStockPrice, searchStocks } = require('../services/alphaVantage');

const getPrice = async (req, res) => {
  try {
    const { symbol } = req.params;
    const data = await getStockPrice(symbol.toUpperCase());
    res.json(data);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

const search = async (req, res) => {
  try {
    const { q } = req.query;
    if (!q) return res.status(400).json({ message: 'Search query do' });
    const results = await searchStocks(q);
    res.json(results);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getPrice, search };