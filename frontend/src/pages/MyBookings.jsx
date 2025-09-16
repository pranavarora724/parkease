import { useEffect, useState } from 'react'
import { getMyBookings, cancelBooking } from '../lib/api'

export default function MyBookings() {
  const [items, setItems] = useState([])
  const [filteredItems, setFilteredItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [cancellingId, setCancellingId] = useState(null)
  const userName = localStorage.getItem('name') || 'User'

  // Auto-refresh bookings every 30 seconds
  useEffect(() => {
    const t = setInterval(() => {
      if (items.length > 0) {
        setItems(prev => [...prev]) // Trigger re-render for countdown timers
      }
    }, 1000)
    return () => clearInterval(t)
  }, [items.length])

  // Load user's bookings on component mount
  useEffect(() => {
    loadMyBookings()
  }, [])

  const loadMyBookings = async () => {
    setLoading(true)
    setError('')
    
    try {
      const driverName = localStorage.getItem('name')
      const vehicleNumber = localStorage.getItem('vehicleNumber')
      
      if (!driverName && !vehicleNumber) {
        setError('Please login to view your bookings')
        return
      }
      
      // Try to get bookings by vehicle number first (most reliable)
      let response
      if (vehicleNumber) {
        response = await fetch(`http://localhost:8085/api/bookings?vehicleNumber=${vehicleNumber}`, {
          headers: { 'Content-Type': 'application/json' }
        })
      } else {
        // Fallback to driver name
        response = await fetch(`http://localhost:8085/api/bookings?vehicleNumber=${driverName}`, {
          headers: { 'Content-Type': 'application/json' }
        })
      }
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      
      const data = await response.json()
      console.log('Fetched bookings:', data) // Debug log
      setItems(data || [])
      setFilteredItems(data || [])
    } catch (err) {
      console.error('Booking fetch error:', err)
      setError(`Failed to fetch your bookings: ${err.message}`)
    } finally {
      setLoading(false)
    }
  }

  // Filter bookings based on search query
  useEffect(() => {
    if (!searchQuery.trim()) {
      setFilteredItems(items)
    } else {
      const filtered = items.filter(item => 
        item.slot.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.status.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.driverName.toLowerCase().includes(searchQuery.toLowerCase())
      )
      setFilteredItems(filtered)
    }
  }, [searchQuery, items])

  const canCancel = (createdAt) => {
    if (!createdAt) return false
    const created = new Date(createdAt).getTime()
    const diffMs = Date.now() - created
    return diffMs <= 5 * 60 * 1000
  }

  const remainingText = (createdAt) => {
    const created = new Date(createdAt).getTime()
    const remaining = Math.max(0, 5 * 60 * 1000 - (Date.now() - created))
    const s = Math.ceil(remaining / 1000)
    const m = Math.floor(s / 60)
    const sec = s % 60
    return `${m}:${sec.toString().padStart(2,'0')}`
  }

  const cancel = async (id) => {
    setCancellingId(id)
    try {
      await cancelBooking(id)
      setItems(items.map(i => i.id === id ? { ...i, status: 'CANCELLED' } : i))
      setFilteredItems(filteredItems.map(i => i.id === id ? { ...i, status: 'CANCELLED' } : i))
    } catch (err) {
      setError('Failed to cancel booking')
    } finally {
      setCancellingId(null)
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'CONFIRMED': return 'bg-green-100 text-green-800 border-green-200'
      case 'CANCELLED': return 'bg-red-100 text-red-800 border-red-200'
      case 'PENDING': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary-500 mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">Loading your bookings...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary-600 via-primary-700 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">My Parking History</h1>
            <p className="text-xl text-primary-100 mb-2">Welcome back, {userName}!</p>
            <p className="text-primary-200">Manage your parking reservations and view your booking history</p>
          </div>
          
          {/* Stats Cards */}
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
              <div className="text-3xl font-bold">{items.length}</div>
              <div className="text-primary-100">Total Bookings</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
              <div className="text-3xl font-bold">{items.filter(b => b.status === 'CONFIRMED').length}</div>
              <div className="text-primary-100">Confirmed</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
              <div className="text-3xl font-bold">{items.filter(b => canCancel(b.createdAt) && b.status !== 'CANCELLED').length}</div>
              <div className="text-primary-100">Cancellable</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Filter */}
        {items.length > 0 && (
          <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-900">Filter Bookings</h2>
              <button
                onClick={loadMyBookings}
                className="px-4 py-2 bg-primary-50 text-primary-600 rounded-lg hover:bg-primary-100 transition-colors flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Refresh
              </button>
            </div>
            <input
              type="text"
              placeholder="Search by slot code, status, or vehicle number..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
            />
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-2xl p-6 mb-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h3 className="text-red-800 font-medium">Error</h3>
                <p className="text-red-600">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* Bookings Grid */}
        {filteredItems.length === 0 && !error ? (
          <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-12 text-center">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-2">No Bookings Yet</h3>
            <p className="text-gray-600 mb-6">You haven't made any parking reservations yet.</p>
            <button 
              onClick={() => window.location.href = '/driver/slots'}
              className="px-6 py-3 bg-primary-600 text-white rounded-xl hover:bg-primary-700 transition-colors font-medium"
            >
              Book Your First Slot
            </button>
          </div>
        ) : (
          <div className="grid gap-6">
            {filteredItems.map(booking => (
              <div key={booking.id} className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-shadow">
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center text-white font-bold text-xl">
                        {booking.slot.code}
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900">Parking Slot {booking.slot.code}</h3>
                        <p className="text-gray-600">Level {booking.slot.level} • {booking.slot.locationDescription}</p>
                        <span className={`inline-flex px-3 py-1 rounded-full text-sm font-medium mt-2 ${getStatusColor(booking.status)}`}>
                          {booking.status}
                        </span>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="text-2xl font-bold text-primary-600">₹{booking.amount}</div>
                      <div className="text-sm text-gray-500">Total Amount</div>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6 mb-6">
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                          <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Start Time</p>
                          <p className="font-medium">{new Date(booking.startTime).toLocaleString()}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                          <svg className="w-4 h-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">End Time</p>
                          <p className="font-medium">{new Date(booking.endTime).toLocaleString()}</p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                          <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Vehicle</p>
                          <p className="font-medium">{booking.vehicleNumber}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                          <svg className="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                          </svg>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Driver</p>
                          <p className="font-medium">{booking.driverName}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action Section */}
                  <div className="border-t border-gray-100 pt-4">
                    {canCancel(booking.createdAt) && booking.status !== 'CANCELLED' ? (
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></div>
                          <span className="text-sm text-orange-600 font-medium">
                            Cancellable for {remainingText(booking.createdAt)}
                          </span>
                        </div>
                        <button 
                          onClick={() => cancel(booking.id)}
                          disabled={cancellingId === booking.id}
                          className="px-6 py-2 bg-red-50 text-red-600 border border-red-200 rounded-xl hover:bg-red-100 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                        >
                          {cancellingId === booking.id ? (
                            <>
                              <div className="w-4 h-4 border-2 border-red-600 border-t-transparent rounded-full animate-spin"></div>
                              Cancelling...
                            </>
                          ) : (
                            <>
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                              </svg>
                              Cancel Booking
                            </>
                          )}
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center justify-between">
                        <div className="text-sm text-gray-500">
                          {booking.status === 'CANCELLED' ? 'Booking was cancelled' : 'Cancellation period expired'}
                        </div>
                        <div className="px-4 py-2 bg-gray-50 text-gray-400 border border-gray-200 rounded-xl font-medium">
                          Cannot Cancel
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}



