import axios from 'axios'

const API = axios.create({ baseURL: 'http://localhost:5000/api/loans' })

API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token')
  if (token) req.headers.Authorization = `Bearer ${token}`
  return req
})

export const getLoans = () => API.get('/')
export const addLoan = (data) => API.post('/', data)
export const updateLoan = (id, data) => API.put(`/${id}`, data)
export const deleteLoan = (id) => API.delete(`/${id}`)