import axios from 'axios'

const API = axios.create({ baseURL: 'http://localhost:5000/api/investments' })

API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token')
  if (token) req.headers.Authorization = `Bearer ${token}`
  return req
})

export const getInvestments = () => API.get('/')
export const addInvestment = (data) => API.post('/', data)
export const updateInvestment = (id, data) => API.put(`/${id}`, data)
export const deleteInvestment = (id) => API.delete(`/${id}`)