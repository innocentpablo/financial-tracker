import axios from 'axios'

const API = axios.create({ baseURL: 'http://localhost:5000/api/budgets' })

API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token')
  if (token) req.headers.Authorization = `Bearer ${token}`
  return req
})

export const getBudgets = () => API.get('/')
export const addBudget = (data) => API.post('/', data)
export const updateBudget = (id, data) => API.put(`/${id}`, data)
export const deleteBudget = (id) => API.delete(`/${id}`)