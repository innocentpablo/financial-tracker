import axios from 'axios'

const API = axios.create({ baseURL: 'http://localhost:5000/api/incomes' })

API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token')
  if (token) req.headers.Authorization = `Bearer ${token}`
  return req
})

export const getIncomes = () => API.get('/')
export const addIncome = (data) => API.post('/', data)
export const updateIncome = (id, data) => API.put(`/${id}`, data)
export const deleteIncome = (id) => API.delete(`/${id}`)