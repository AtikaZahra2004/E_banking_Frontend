import axios from 'axios'

const API = axios.create({
  baseURL: 'http://127.0.0.1:8000/api',
})

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export const registerUser = (data) => API.post('/register/', data)
export const loginUser = (data) => API.post('/login/', data)
export const getDashboard = () => API.get('/dashboard/')
export const depositAmount = (data) => API.post('/deposit/', data)
export const withdrawAmount = (data) => API.post('/withdraw/', data)
export const transferAmount = (data) => API.post('/transfer/', data)
export const getTransactions = () => API.get('/transactions/')