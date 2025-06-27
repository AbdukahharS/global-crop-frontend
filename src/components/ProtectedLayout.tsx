import { Outlet, Navigate } from 'react-router-dom'
import { useAuth } from '../store/useAuth'
import Navbar from './Navbar'
import { Sidebar } from './Sidebar'

export default function ProtectedLayout() {
  const isAuthenticated = useAuth((state) => state.isAuthenticated)

  return isAuthenticated ? (
    <div className='bg-[#F8F8F8] min-h-screen'>
      <Sidebar />
      <main>
        <Navbar />
        <Outlet />
      </main>
    </div>
  ) : (
    <Navigate to='/login' replace />
  )
}
