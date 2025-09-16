import { Link, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { getAllSlots } from '../../lib/api'

export default function DriverHome() {
  const [stats, setStats] = useState({
    availableSlots: 0,
    totalSlots: 0
  })
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState('')
  const location = useLocation()
  const name = localStorage.getItem('name') || 'Driver'

  useEffect(() => {
    // Show success message if redirected from payment
    if (location.state?.message) {
      setMessage(location.state.message)
      setTimeout(() => setMessage(''), 5000)
    }
  }, [location])

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const slots = await getAllSlots()
        setStats({
          availableSlots: slots.filter(s => s.available).length,
          totalSlots: slots.length
        })
      } catch (error) {
        console.error('Failed to fetch slot stats:', error)
      } finally {
        setLoading(false)
      }
    }
    
    fetchStats()
  }, [])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {message && (
        <div className="mb-6 bg-green-50 border border-green-200 rounded-lg p-4">
          <div className="flex items-center gap-2">
            <span className="text-green-500 text-xl">✅</span>
            <p className="text-green-800 font-medium">{message}</p>
          </div>
        </div>
      )}

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome back, {name}!</h1>
        <p className="text-gray-600">Find and book your perfect parking spot</p>
      </div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl shadow-medium p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm font-medium">Available Slots</p>
              <p className="text-3xl font-bold">{loading ? '...' : stats.availableSlots}</p>
              <p className="text-green-100 text-sm mt-1">Ready to book now</p>
            </div>
            <div className="text-4xl opacity-80">🅿️</div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-medium p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm font-medium">Total Slots</p>
              <p className="text-3xl font-bold">{loading ? '...' : stats.totalSlots}</p>
              <p className="text-blue-100 text-sm mt-1">In our facility</p>
            </div>
            <div className="text-4xl opacity-80">🏢</div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <Link 
          to="/driver/slots" 
          className="group bg-white rounded-2xl shadow-medium border border-gray-200 p-8 hover:shadow-lg transform hover:-translate-y-1 transition-all duration-200"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center group-hover:bg-primary-200 transition-colors">
              <span className="text-3xl">🚗</span>
            </div>
            <div className="text-primary-500 group-hover:text-primary-600 transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">Book a Slot</h3>
          <p className="text-gray-600">Find and reserve available parking spaces</p>
          <div className="mt-4 inline-flex items-center text-primary-600 font-medium">
            View Available Slots
          </div>
        </Link>

        <Link 
          to="/driver/bookings" 
          className="group bg-white rounded-2xl shadow-medium border border-gray-200 p-8 hover:shadow-lg transform hover:-translate-y-1 transition-all duration-200"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center group-hover:bg-purple-200 transition-colors">
              <span className="text-3xl">📋</span>
            </div>
            <div className="text-purple-500 group-hover:text-purple-600 transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">My Bookings</h3>
          <p className="text-gray-600">View and manage your reservations</p>
          <div className="mt-4 inline-flex items-center text-purple-600 font-medium">
            View My Bookings
          </div>
        </Link>
      </div>

      {/* How it Works */}
      <div className="bg-white rounded-2xl shadow-medium border border-gray-200 p-8">
        <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">How ParkEase Works</h3>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">1️⃣</span>
            </div>
            <h4 className="font-semibold text-gray-900 mb-2">Choose Your Slot</h4>
            <p className="text-gray-600 text-sm">Browse available parking slots and select the one that suits your needs</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">2️⃣</span>
            </div>
            <h4 className="font-semibold text-gray-900 mb-2">Book & Pay</h4>
            <p className="text-gray-600 text-sm">Enter your details, select duration, and confirm your booking with payment</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">3️⃣</span>
            </div>
            <h4 className="font-semibold text-gray-900 mb-2">Park & Enjoy</h4>
            <p className="text-gray-600 text-sm">Arrive at your reserved slot and enjoy hassle-free parking</p>
          </div>
        </div>
      </div>
    </div>
  )
}


