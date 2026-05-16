import axios from 'axios'

const API = axios.create({ baseURL: 'http://localhost:5000/api/auth' })

API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token')
  if (token) req.headers.Authorization = `Bearer ${token}`
  return req
})

export const register = (data) => API.post('/register', data)
export const login = (data) => API.post('/login', data)
export const getMe = () => API.get('/me')
export const updateProfile = (data) => API.put('/profile', data)

export default API