import axios from 'axios'

const API = axios.create({ baseURL: 'http://localhost:5000/api/bills' })

API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token')
  if (token) req.headers.Authorization = `Bearer ${token}`
  return req
})

export const getBills = () => API.get('/')
export const addBill = (data) => API.post('/', data)
export const updateBill = (id, data) => API.put(`/${id}`, data)
export const deleteBill = (id) => API.delete(`/${id}`)