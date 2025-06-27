import { Outlet, Navigate } from 'react-router-dom'
import { useAuth } from '../store/useAuth'
import Navbar from './Navbar'
import { Sidebar } from './Sidebar'

export default function ProtectedLayout() {
  const isAuthenticated = useAuth((state) => state.isAuthenticated)

  return isAuthenticated ? (
    <div className='bg-[#F8F8F8] min-h-screen pt-[171px]'>
      <Sidebar />
      <main>
        <Navbar />
        <section className='ml-[345px] pl-10 pr-6'>
          <Outlet />
        </section>
      </main>
    </div>
  ) : (
    <Navigate to='/login' replace />
  )
}
