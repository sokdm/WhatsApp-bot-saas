import { create } from 'zustand'

export const useStore = create((set, get) => ({
  // Auth
  user: null,
  token: localStorage.getItem('token'),
  isAuthenticated: !!localStorage.getItem('token'),
  
  // Admin
  admin: null,
  adminToken: localStorage.getItem('adminToken'),
  isAdmin: !!localStorage.getItem('adminToken'),
  
  // Connection
  session: null,
  pairingCode: null,
  connectionStatus: 'disconnected',
  
  // UI
  theme: 'dark',
  sidebarOpen: true,
  
  // Actions
  setUser: (user, token) => {
    localStorage.setItem('token', token)
    set({ user, token, isAuthenticated: true })
  },
  setAdmin: (admin, token) => {
    localStorage.setItem('adminToken', token)
    set({ admin, adminToken: token, isAdmin: true })
  },
  logout: () => {
    localStorage.removeItem('token')
    set({ user: null, token: null, isAuthenticated: false })
  },
  adminLogout: () => {
    localStorage.removeItem('adminToken')
    set({ admin: null, adminToken: null, isAdmin: false })
  },
  setSession: (session) => set({ session }),
  setPairingCode: (code) => set({ pairingCode: code }),
  setConnectionStatus: (status) => set({ connectionStatus: status }),
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
}))
