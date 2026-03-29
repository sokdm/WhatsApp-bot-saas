import { Routes, Route, Navigate } from 'react-router-dom'
import { useStore } from './store/useStore'
import LandingPage from './pages/LandingPage'
import GetStarted from './pages/GetStarted'
import Dashboard from './pages/Dashboard'
import AdminLogin from './pages/admin/AdminLogin'
import AdminDashboard from './pages/admin/AdminDashboard'
import Layout from './components/Layout'

function App() {
  const { isAuthenticated, isAdmin } = useStore()

  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/get-started" element={<GetStarted />} />
      
      {/* User Routes - Allow access to dashboard even without auth for now */}
      <Route element={<Layout />}>
        <Route path="/dashboard" element={<Dashboard />} />
      </Route>

      {/* Admin Routes */}
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route element={isAdmin ? <Layout admin /> : <Navigate to="/admin/login" />}>
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
      </Route>
    </Routes>
  )
}

export default App
