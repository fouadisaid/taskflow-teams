import { NavLink, Outlet } from 'react-router'
import Header from '../components/Header'

const linkClass = ({ isActive }: { isActive: boolean }) =>
  isActive ? 'font-semibold text-blue-600' : 'text-gray-600 hover:text-gray-900'

function AppLayout() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <nav className="flex gap-4 border-b border-gray-200 bg-white px-6 py-2">
        <NavLink to="/projects" className={linkClass}>
          Projets
        </NavLink>
        <NavLink to="/about" className={linkClass}>
          À propos
        </NavLink>
      </nav>
      <main className="mx-auto max-w-6xl p-6">
        <Outlet />
      </main>
    </div>
  )
}

export default AppLayout