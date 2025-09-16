import { Outlet, Link } from 'react-router-dom'
import './App.css'

function App() {
  return (
    <div className="app-container bg-gradient-to-br from-paper to-gray-50 text-ink min-h-screen flex flex-col">
      <header className="sticky top-0 z-20 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-soft">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 font-bold text-xl text-primary-600 hover:text-primary-700 transition-colors">
            <div className="relative">
              <span className="h-10 w-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 text-white flex items-center justify-center font-bold text-lg shadow-medium">
                P
              </span>
              <div className="absolute -top-1 -right-1 h-3 w-3 bg-accent rounded-full animate-pulse-slow"></div>
            </div>
            <span className="bg-gradient-to-r from-primary-600 to-primary-700 bg-clip-text text-transparent">
              ParkEase
            </span>
          </Link>
          <nav className="flex items-center gap-3">
            <Link 
              to="/login" 
              className="px-5 py-2.5 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400 transition-all duration-200 font-medium"
            >
              Login
            </Link>
            <Link 
              to="/register" 
              className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-medium hover:from-primary-600 hover:to-primary-700 hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 font-medium"
            >
              Get Started
            </Link>
          </nav>
        </div>
      </header>
      <main className="flex-1 min-h-[calc(100vh-140px)]">
        <Outlet />
      </main>
      <footer className="border-t border-gray-200 py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-3">
              <span className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary-500 to-primary-600 text-white flex items-center justify-center font-bold">P</span>
              <span className="font-semibold text-gray-800">ParkEase</span>
            </div>
            <div className="text-sm text-gray-600">
              © {new Date().getFullYear()} ParkEase. Smart parking made simple.
            </div>
            <div className="flex gap-6 text-sm text-gray-500">
              <a href="#" className="hover:text-primary-600 transition-colors">Privacy</a>
              <a href="#" className="hover:text-primary-600 transition-colors">Terms</a>
              <a href="#" className="hover:text-primary-600 transition-colors">Support</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
