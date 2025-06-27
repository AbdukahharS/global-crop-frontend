import { Outlet, Navigate } from 'react-router-dom'
import { useAuth } from '../store/useAuth'
import Navbar from './Navbar'
import { Sidebar } from './Sidebar'

export default function ProtectedLayout() {
  const isAuthenticated = useAuth((state) => state.isAuthenticated)

  return isAuthenticated ? (
    <>
      <Navbar />
      <main>
        <Sidebar />
        <Outlet />
      </main>
    </>
  ) : (
    <Navigate to='/login' replace />
  )
}
