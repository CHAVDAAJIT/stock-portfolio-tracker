const Portfolio = require('../models/Portfolio');
const { getStockPrice } = require('../services/alphaVantage');

// Portfolio fetch karo with live prices
const getPortfolio = async (req, res) => {
  try {
    const holdings = await Portfolio.find({ user: req.user._id });

    const portfolioWithPrices = await Promise.all(
      holdings.map(async (holding) => {
        try {
          const liveData = await getStockPrice(holding.symbol);
          const currentValue = liveData.price * holding.quantity;
          const investedValue = holding.buyPrice * holding.quantity;
          const profitLoss = currentValue - investedValue;
          const profitLossPercent = ((profitLoss / investedValue) * 100).toFixed(2);

          return {
            _id: holding._id,
            symbol: holding.symbol,
            companyName: holding.companyName,
            quantity: holding.quantity,
            buyPrice: holding.buyPrice,
            currentPrice: liveData.price,
            change: liveData.change,
            changePercent: liveData.changePercent,
            currentValue: currentValue.toFixed(2),
            investedValue: investedValue.toFixed(2),
            profitLoss: profitLoss.toFixed(2),
            profitLossPercent
          };
        } catch {
          return holding;
        }
      })
    );

    res.json(portfolioWithPrices);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Stock add karo
const addStock = async (req, res) => {
  try {
    const { symbol, companyName, quantity, buyPrice } = req.body;

    const existing = await Portfolio.findOne({ user: req.user._id, symbol });
    if (existing) {
      return res.status(400).json({ message: 'Yeh stock already portfolio mein hai' });
    }

    const stock = await Portfolio.create({
      user: req.user._id,
      symbol: symbol.toUpperCase(),
      companyName,
      quantity,
      buyPrice
    });

    res.status(201).json(stock);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Stock remove karo
const removeStock = async (req, res) => {
  try {
    const stock = await Portfolio.findById(req.params.id);

    if (!stock) return res.status(404).json({ message: 'Stock nahi mila' });
    if (stock.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Permission nahi hai' });
    }

    await stock.deleteOne();
    res.json({ message: 'Stock remove ho gaya' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getPortfolio, addStock, removeStock };