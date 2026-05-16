import axios from 'axios'

const API = axios.create({ baseURL: 'http://localhost:5000/api/transactions' })

API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token')
  if (token) req.headers.Authorization = `Bearer ${token}`
  return req
})

export const getTransactions = () => API.get('/')
export const addTransaction = (data) => API.post('/', data)
export const updateTransaction = (id, data) => API.put(`/${id}`, data)
export const deleteTransaction = (id) => API.delete(`/${id}`)