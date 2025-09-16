import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom'
import { useEffect } from 'react'

export default function DashboardLayout({ role }) {
  const navigate = useNavigate()
  const location = useLocation()
  const name = localStorage.getItem('name') || (role === 'ADMIN' ? 'Admin' : 'Driver')
  const userRole = localStorage.getItem('role')
  
  useEffect(() => {
    // Check if user is authenticated and has correct role
    const token = localStorage.getItem('token')
    if (!token || !userRole) {
      navigate('/login')
      return
    }
    
    // Redirect if role mismatch
    if (role === 'ADMIN' && userRole !== 'ADMIN') {
      navigate('/driver')
    } else if (role === 'DRIVER' && userRole === 'ADMIN') {
      navigate('/admin')
    }
  }, [role, userRole, navigate])

  const logout = () => { 
    localStorage.clear()
    navigate('/')
  }

  const isActive = (path) => location.pathname === path

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-8">
              <Link to={role === 'ADMIN' ? '/admin' : '/driver'} className="flex items-center gap-2">
                <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">P</span>
                </div>
                <span className="text-xl font-bold text-gray-900">ParkEase</span>
                <span className="text-sm text-primary-600 font-medium">
                  {role === 'ADMIN' ? 'Admin' : 'Driver'}
                </span>
              </Link>
              
              {role === 'DRIVER' && (
                <nav className="hidden md:flex items-center gap-1">
                  <Link 
                    to="/driver" 
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      isActive('/driver') 
                        ? 'bg-primary-100 text-primary-700' 
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                    }`}
                  >
                    Dashboard
                  </Link>
                  <Link 
                    to="/driver/slots" 
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      isActive('/driver/slots') 
                        ? 'bg-primary-100 text-primary-700' 
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                    }`}
                  >
                    Book Slots
                  </Link>
                  <Link 
                    to="/driver/bookings" 
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      isActive('/driver/bookings') 
                        ? 'bg-primary-100 text-primary-700' 
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                    }`}
                  >
                    My Bookings
                  </Link>
                </nav>
              )}
            </div>
            
            <div className="flex items-center gap-4">
              <div className="text-sm">
                <span className="text-gray-500">Welcome, </span>
                <span className="font-medium text-gray-900">{name}</span>
              </div>
              <button 
                onClick={logout} 
                className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>
      
      {/* Mobile Navigation for Driver */}
      {role === 'DRIVER' && (
        <nav className="md:hidden bg-white border-b border-gray-200 px-4 py-2">
          <div className="flex gap-1">
            <Link 
              to="/driver" 
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive('/driver') 
                  ? 'bg-primary-100 text-primary-700' 
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              Dashboard
            </Link>
            <Link 
              to="/driver/slots" 
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive('/driver/slots') 
                  ? 'bg-primary-100 text-primary-700' 
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              Book Slots
            </Link>
            <Link 
              to="/driver/bookings" 
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive('/driver/bookings') 
                  ? 'bg-primary-100 text-primary-700' 
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              My Bookings
            </Link>
          </div>
        </nav>
      )}
      
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  )
}


