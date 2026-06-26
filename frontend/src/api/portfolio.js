import axios from 'axios'

const API = import.meta.env.VITE_API_URL

export const getPortfolioAPI = (token) =>
  axios.get(`${API}/portfolio`, {
    headers: { Authorization: `Bearer ${token}` }
  })

export const addStockAPI = (data, token) =>
  axios.post(`${API}/portfolio`, data, {
    headers: { Authorization: `Bearer ${token}` }
  })

export const removeStockAPI = (id, token) =>
  axios.delete(`${API}/portfolio/${id}`, {
    headers: { Authorization: `Bearer ${token}` }
  })