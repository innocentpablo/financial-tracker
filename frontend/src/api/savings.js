import axios from 'axios'

const API = axios.create({ baseURL: 'http://localhost:5000/api/savings' })

API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token')
  if (token) req.headers.Authorization = `Bearer ${token}`
  return req
})

export const getSavingsGoals = () => API.get('/')
export const addSavingsGoal = (data) => API.post('/', data)
export const updateSavingsGoal = (id, data) => API.put(`/${id}`, data)
export const deleteSavingsGoal = (id) => API.delete(`/${id}`)