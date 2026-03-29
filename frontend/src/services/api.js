import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000',
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor - add auth token if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token') || localStorage.getItem('adminToken')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      window.location.href = '/'
    }
    return Promise.reject(error)
  }
)

export const authAPI = {
  login: (data) => api.post('/api/auth/login', data),
  register: (data) => api.post('/api/auth/register', data),
  getMe: () => api.get('/api/auth/me'),
}

export const whatsappAPI = {
  connect: (data) => api.post('/api/whatsapp/connect', data),
  disconnect: (data) => api.post('/api/whatsapp/disconnect', data),
  getStatus: (phone, server) => api.get(`/api/whatsapp/status/${phone}/${server}`),
  getSessions: () => api.get('/api/whatsapp/sessions'),
  updateSettings: (data) => api.put('/api/whatsapp/settings', data),
}

export const adminAPI = {
  login: (data) => api.post('/admin/login', data),
  getDashboard: () => api.get('/admin/dashboard'),
  getUsers: (params) => api.get('/admin/users', { params }),
  getSessions: (params) => api.get('/admin/sessions', { params }),
  stopSession: (data) => api.post('/admin/stop-session', data),
  lockServer: (data) => api.post('/admin/lock-server', data),
  unlockServer: (data) => api.post('/admin/unlock-server', data),
}

export default api
