const axios = require('axios');

const cache = {};
const CACHE_DURATION = 15 * 60 * 1000; // 15 minutes

const getStockPrice = async (symbol) => {
  const now = Date.now();

  // Cache check
  if (cache[symbol] && (now - cache[symbol].timestamp) < CACHE_DURATION) {
    console.log(`Cache se mil gaya: ${symbol}`);
    return cache[symbol].data;
  }

  try {
    const response = await axios.get(`https://www.alphavantage.co/query`, {
      params: {
        function: 'GLOBAL_QUOTE',
        symbol: symbol,
        apikey: process.env.ALPHA_VANTAGE_KEY
      }
    });

    const quote = response.data['Global Quote'];

    if (!quote || !quote['05. price']) {
      throw new Error('Stock nahi mila');
    }

    const data = {
      symbol: quote['01. symbol'],
      price: parseFloat(quote['05. price']),
      change: parseFloat(quote['09. change']),
      changePercent: quote['10. change percent'],
      high: parseFloat(quote['03. high']),
      low: parseFloat(quote['04. low']),
      volume: quote['06. volume']
    };

    // Cache mein save karo
    cache[symbol] = { data, timestamp: now };

    return data;
  } catch (error) {
    throw new Error(`Price fetch nahi hua: ${error.message}`);
  }
};

const searchStocks = async (keywords) => {
  try {
    const response = await axios.get(`https://www.alphavantage.co/query`, {
      params: {
        function: 'SYMBOL_SEARCH',
        keywords: keywords,
        apikey: process.env.ALPHA_VANTAGE_KEY
      }
    });

    const matches = response.data['bestMatches'] || [];

    return matches.slice(0, 5).map(match => ({
      symbol: match['1. symbol'],
      name: match['2. name'],
      type: match['3. type'],
      region: match['4. region']
    }));
  } catch (error) {
    throw new Error(`Search nahi hua: ${error.message}`);
  }
};

module.exports = { getStockPrice, searchStocks };