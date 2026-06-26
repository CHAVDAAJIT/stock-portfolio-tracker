import axios from 'axios'

const API = import.meta.env.VITE_API_URL

export const searchStocksAPI = (query, token) =>
  axios.get(`${API}/stocks/search?q=${query}`, {
    headers: { Authorization: `Bearer ${token}` }
  })

export const getStockPriceAPI = (symbol, token) =>
  axios.get(`${API}/stocks/${symbol}`, {
    headers: { Authorization: `Bearer ${token}` }
  })