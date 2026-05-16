import axios from 'axios'

const API = axios.create({ baseURL: 'http://localhost:5000/api/wishlist' })

API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token')
  if (token) req.headers.Authorization = `Bearer ${token}`
  return req
})

export const getWishlist = () => API.get('/')
export const addWishlistItem = (data) => API.post('/', data)
export const updateWishlistItem = (id, data) => API.put(`/${id}`, data)
export const deleteWishlistItem = (id) => API.delete(`/${id}`)