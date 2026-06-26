import axios from 'axios'

const API = import.meta.env.VITE_API_URL

export const registerAPI = (data) =>
  axios.post(`${API}/auth/register`, data)

export const loginAPI = (data) =>
  axios.post(`${API}/auth/login`, data)