import axios from 'axios'

const API = axios.create({ baseURL: 'http://localhost:5000/api/notifications' })

API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token')
  if (token) req.headers.Authorization = `Bearer ${token}`
  return req
})

export const getNotifications = () => API.get('/')
export const addNotification = (data) => API.post('/', data)
export const markAsRead = (id) => API.put(`/${id}/read`)
export const updateNotification = (id, data) => API.put(`/${id}`, data)
export const deleteNotification = (id) => API.delete(`/${id}`)