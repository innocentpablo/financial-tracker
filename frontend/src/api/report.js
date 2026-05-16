import axios from 'axios'

const API = axios.create({ baseURL: 'http://localhost:5000/api/reports' })

API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token')
  if (token) req.headers.Authorization = `Bearer ${token}`
  return req
})

export const getSummary = () => API.get('/summary')
// Add more report endpoints as needed, e.g.:
// export const getMonthlyReport = (month, year) => API.get(`/monthly?month=${month}&year=${year}`)