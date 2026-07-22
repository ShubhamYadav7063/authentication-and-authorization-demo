import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { ProtectedRoute } from './components/ProtectedRoute'
import { AuthProvider, homeForRole, useAuth } from './context/AuthContext'
import { DashboardPage } from './pages/DashboardPage'
import { LoginPage } from './pages/LoginPage'
import { RegisterPage } from './pages/RegisterPage'
import { NotFoundPage, UnauthorizedPage } from './pages/StatusPages'

function HomeRedirect() {
  const { user, loading } = useAuth()
  if (loading) return null
  return <Navigate to={user ? homeForRole(user.role) : '/login'} replace />
}

export default function App() {
  return <BrowserRouter><AuthProvider><Routes>
    <Route path="/" element={<HomeRedirect />} />
    <Route path="/login" element={<LoginPage />} />
    <Route path="/register" element={<RegisterPage />} />
    <Route element={<ProtectedRoute allowedRoles={['Employee', 'Manager', 'Admin']} />}><Route path="/employee" element={<DashboardPage level="Employee" />} /></Route>
    <Route element={<ProtectedRoute allowedRoles={['Manager', 'Admin']} />}><Route path="/manager" element={<DashboardPage level="Manager" />} /></Route>
    <Route element={<ProtectedRoute allowedRoles={['Admin']} />}><Route path="/admin" element={<DashboardPage level="Admin" />} /></Route>
    <Route path="/unauthorized" element={<UnauthorizedPage />} />
    <Route path="*" element={<NotFoundPage />} />
  </Routes></AuthProvider></BrowserRouter>
}
