import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { login } from '../../lib/api'

export default function Login() {
  const [role, setRole] = useState('driver')
  const [form, setForm] = useState({ email: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const navigate = useNavigate()
  const submit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const data = await login({ email: form.email, password: form.password })
      localStorage.setItem('token', data.token)
      localStorage.setItem('role', data.role)
      localStorage.setItem('name', data.name)
      if (data.role === 'ADMIN') navigate('/admin')
      else navigate('/driver')
    } catch (err) {
      setError(err?.response?.data?.error || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-[calc(100vh-200px)] flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <div className="bg-white rounded-2xl shadow-medium p-8 border border-gray-200">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl mb-4">
              <span className="text-white text-2xl font-bold">P</span>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome back</h1>
            <p className="text-gray-600">Sign in to your ParkEase account</p>
          </div>

          <div className="mb-6">
            <div className="flex bg-gray-100 rounded-xl p-1">
              <button 
                type="button"
                className={`flex-1 py-2.5 px-4 rounded-lg font-medium transition-all duration-200 ${
                  role === 'driver' 
                    ? 'bg-white text-primary-600 shadow-sm' 
                    : 'text-gray-600 hover:text-gray-900'
                }`} 
                onClick={() => setRole('driver')}
              >
                Driver
              </button>
              <button 
                type="button"
                className={`flex-1 py-2.5 px-4 rounded-lg font-medium transition-all duration-200 ${
                  role === 'admin' 
                    ? 'bg-white text-primary-600 shadow-sm' 
                    : 'text-gray-600 hover:text-gray-900'
                }`} 
                onClick={() => setRole('admin')}
              >
                Admin
              </button>
            </div>
          </div>

          <form onSubmit={submit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <input 
                required 
                type="email" 
                placeholder="Enter your email" 
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                value={form.email} 
                onChange={e => setForm({...form, email: e.target.value})} 
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <input 
                required 
                type="password" 
                placeholder="Enter your password" 
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                value={form.password} 
                onChange={e => setForm({...form, password: e.target.value})} 
              />
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                <p className="text-red-600 text-sm">{error}</p>
              </div>
            )}

            <button 
              type="submit"
              disabled={loading}
              className="w-full py-3 px-4 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-semibold rounded-xl shadow-medium hover:from-primary-600 hover:to-primary-700 hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              {loading ? 'Signing in...' : `Sign in as ${role}`}
            </button>
          </form>

          {role === 'driver' && (
            <div className="mt-6 text-center">
              <p className="text-gray-600">
                Don't have an account?{' '}
                <Link className="text-primary-600 hover:text-primary-700 font-medium" to="/register">
                  Register here
                </Link>
              </p>
            </div>
          )}
          
          {role === 'admin' && (
            <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-blue-800 text-sm">
                <strong>Demo Admin:</strong> admin@gmail.com / admin123
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}


