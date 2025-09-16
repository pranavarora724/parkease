import { useState, useEffect } from 'react'
import { getAllSlots, getAdminStats, getAllBookings, createSlot, deleteSlot, cancelBooking, makeSlotAvailable, getAllUsers, getPaymentHistory, getRecentActivity } from '../../lib/api'

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview')
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState({})
  const [bookings, setBookings] = useState([])
  const [slots, setSlots] = useState([])
  const [users, setUsers] = useState([])
  const [payments, setPayments] = useState([])
  const [activity, setActivity] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [newSlot, setNewSlot] = useState({ code: '', level: 1, locationDescription: '', pricePerHour: 50 })

  useEffect(() => {
    loadData()
    const interval = setInterval(loadData, 30000)
    return () => clearInterval(interval)
  }, [])

  const loadData = async () => {
    setLoading(true)
    try {
      console.log('Loading admin data...')
      const [statsData, bookingsData, slotsData, usersData, paymentsData, activityData] = await Promise.all([
        getAdminStats().catch(() => ({})),
        getAllBookings().catch(() => []),
        getAllSlots().catch(() => []),
        getAllUsers().catch(() => []),
        getPaymentHistory().catch(() => []),
        getRecentActivity().catch(() => [])
      ])
      
      console.log('Data loaded:', { bookingsData, usersData, paymentsData, activityData })
      
      setStats(statsData || {})
      setBookings(bookingsData || [])
      setSlots(slotsData || [])
      setUsers(usersData || [])
      setPayments(paymentsData || [])
      setActivity(activityData || [])
    } catch (error) {
      console.error('Error loading admin data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleCreateSlot = async (e) => {
    e.preventDefault()
    try {
      console.log('Creating slot:', newSlot)
      await createSlot(newSlot)
      setNewSlot({ code: '', level: 1, locationDescription: '', pricePerHour: 50 })
      alert('Slot created successfully!')
      loadData()
    } catch (error) {
      console.error('Error creating slot:', error)
      alert('Error creating slot: ' + (error.response?.data?.message || error.message))
    }
  }

  const handleDeleteSlot = async (slotId) => {
    if (window.confirm('Are you sure you want to delete this slot?')) {
      try {
        await deleteSlot(slotId)
        loadData()
      } catch (error) {
        console.error('Error deleting slot:', error)
      }
    }
  }

  const handleCancelBooking = async (bookingId) => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      try {
        await cancelBooking(bookingId)
        alert('Booking cancelled and slot made available!')
        loadData()
      } catch (error) {
        console.error('Error cancelling booking:', error)
        alert('Error cancelling booking')
      }
    }
  }

  const handleMakeSlotAvailable = async (bookingId, slotCode) => {
    if (window.confirm(`Remove cancelled booking and make slot ${slotCode} available?`)) {
      try {
        await makeSlotAvailable(bookingId)
        alert(`Cancelled booking removed and slot ${slotCode} is now available!`)
        loadData()
      } catch (error) {
        console.error('Error making slot available:', error)
        alert('Error making slot available')
      }
    }
  }

  const filteredBookings = bookings.filter(booking => {
    const matchesSearch = booking.driverName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         booking.vehicleNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         booking.slot?.code?.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === 'all' || booking.status === filterStatus
    return matchesSearch && matchesStatus
  })

  const totalRevenue = bookings.filter(b => b.status === 'CONFIRMED').reduce((sum, b) => sum + (b.amount || 0), 0)
  const availableSlots = slots.filter(s => s.available).length
  const occupiedSlots = slots.filter(s => !s.available).length

  const tabs = [
    { id: 'overview', label: 'Overview', icon: '📊' },
    { id: 'bookings', label: 'Bookings', icon: '📅' },
    { id: 'users', label: 'Users', icon: '👥' },
    { id: 'payments', label: 'Payments', icon: '💳' },
    { id: 'activity', label: 'Live Activity', icon: '🔴' },
    { id: 'slots', label: 'Slot Management', icon: '🅿️' }
  ]

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">Loading admin dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl shadow-2xl p-8 text-white">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-4xl font-bold mb-2">ParkEase Admin Dashboard</h1>
                <p className="text-blue-100 text-lg">Real-time parking management system</p>
              </div>
              <div className="flex items-center gap-2 text-blue-100">
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-sm">Live Updates</span>
              </div>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="flex flex-wrap gap-2 mt-6 bg-white rounded-2xl p-2 shadow-lg">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all ${
                  activeTab === tab.id
                    ? 'bg-blue-500 text-white shadow-lg'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <span className="text-lg">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl shadow-lg p-6 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-blue-100 text-sm font-medium">Total Bookings</p>
                    <p className="text-3xl font-bold">{bookings.length}</p>
                  </div>
                  <div className="text-4xl">📊</div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-2xl shadow-lg p-6 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-green-100 text-sm font-medium">Total Revenue</p>
                    <p className="text-3xl font-bold">₹{totalRevenue}</p>
                  </div>
                  <div className="text-4xl">💰</div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-2xl shadow-lg p-6 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-purple-100 text-sm font-medium">Available Slots</p>
                    <p className="text-3xl font-bold">{availableSlots}</p>
                  </div>
                  <div className="text-4xl">🅿️</div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl shadow-lg p-6 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-orange-100 text-sm font-medium">Occupied Slots</p>
                    <p className="text-3xl font-bold">{occupiedSlots}</p>
                  </div>
                  <div className="text-4xl">🚗</div>
                </div>
              </div>
            </div>

            {/* Recent Activity Preview */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-gray-900">Recent Activity</h3>
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              </div>
              <div className="space-y-4">
                {activity.slice(0, 5).map((item, index) => (
                  <div key={index} className="flex items-center gap-3 py-3 border-b border-gray-100 last:border-0">
                    <div className="w-8 h-8 rounded-lg bg-blue-500 flex items-center justify-center text-white text-sm">
                      📅
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">{item.driverName || 'Unknown'}</p>
                      <p className="text-xs text-gray-500">{item.description || 'Activity'}</p>
                    </div>
                    <div className="text-xs text-gray-400">
                      {item.timestamp ? new Date(item.timestamp).toLocaleTimeString() : 'Now'}
                    </div>
                  </div>
                ))}
                {activity.length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    <p>No recent activity</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Bookings Tab */}
        {activeTab === 'bookings' && (
          <div className="space-y-6">
            {/* Search and Filter */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <input
                    type="text"
                    placeholder="Search by driver, vehicle, or slot..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="all">All Status</option>
                  <option value="PENDING">Pending</option>
                  <option value="CONFIRMED">Confirmed</option>
                  <option value="CANCELLED">Cancelled</option>
                </select>
              </div>
            </div>

            {/* Bookings Table */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Driver</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Vehicle</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Slot</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Time</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredBookings.length > 0 ? filteredBookings.map((booking) => (
                      <tr key={booking.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{booking.driverName || 'N/A'}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{booking.vehicleNumber || 'N/A'}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{booking.slot?.code || 'N/A'}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {booking.startTime ? new Date(booking.startTime).toLocaleString() : 'N/A'}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">₹{booking.amount || 0}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                            booking.status === 'CONFIRMED' ? 'bg-green-100 text-green-800' :
                            booking.status === 'CANCELLED' ? 'bg-red-100 text-red-800' :
                            'bg-yellow-100 text-yellow-800'
                          }`}>
                            {booking.status || 'UNKNOWN'}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          {booking.status === 'CANCELLED' ? (
                            <button
                              onClick={() => handleMakeSlotAvailable(booking.id, booking.slot?.code)}
                              className="text-green-600 hover:text-green-900 transition-colors"
                            >
                              Make Available
                            </button>
                          ) : (
                            <button
                              onClick={() => handleCancelBooking(booking.id)}
                              className="text-red-600 hover:text-red-900 transition-colors"
                            >
                              Cancel
                            </button>
                          )}
                        </td>
                      </tr>
                    )) : (
                      <tr>
                        <td colSpan="7" className="px-6 py-12 text-center text-gray-500">
                          No bookings found
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Users Tab */}
        {activeTab === 'users' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900">User Management</h2>
              <div className="text-sm text-gray-500">Total Users: {users.length}</div>
            </div>

            <div className="space-y-4">
              {users.length > 0 ? users.map((user, index) => (
                <div key={index} className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                      {user.driverName ? user.driverName.charAt(0).toUpperCase() : 'U'}
                    </div>
                    
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">{user.driverName || 'Unknown User'}</h3>
                      <p className="text-sm text-gray-500">Vehicle: {user.vehicleNumber || 'N/A'}</p>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <p className="text-2xl font-bold text-blue-600">{user.totalBookings || 0}</p>
                        <p className="text-xs text-gray-500">Total Bookings</p>
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-green-600">{user.confirmedBookings || 0}</p>
                        <p className="text-xs text-gray-500">Confirmed</p>
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-purple-600">₹{user.totalSpent || 0}</p>
                        <p className="text-xs text-gray-500">Total Spent</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <p className="text-sm text-gray-500">Last booking: {user.lastBooking || 'Never'}</p>
                  </div>
                </div>
              )) : (
                <div className="text-center py-12 text-gray-500">
                  <p>No users found</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Payments Tab */}
        {activeTab === 'payments' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900">Payment History</h2>
              <div className="text-lg font-bold text-green-600">Total Revenue: ₹{totalRevenue}</div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Driver</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Vehicle</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Slot</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {payments.length > 0 ? payments.map((payment, index) => (
                      <tr key={index} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{payment.driverName || 'N/A'}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{payment.vehicleNumber || 'N/A'}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{payment.slotCode || 'N/A'}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-green-600">₹{payment.amount || 0}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {payment.timestamp ? new Date(payment.timestamp).toLocaleString() : 'N/A'}
                        </td>
                      </tr>
                    )) : (
                      <tr>
                        <td colSpan="5" className="px-6 py-12 text-center text-gray-500">
                          No payment history found
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Live Activity Tab */}
        {activeTab === 'activity' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900">Live Activity Feed</h2>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                Auto-refreshing every 30s
              </div>
            </div>

            <div className="space-y-4">
              {activity.length > 0 ? activity.map((item, index) => (
                <div key={index} className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-500 flex items-center justify-center text-white font-bold">
                      📅
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-gray-900">{item.description || 'Activity'}</h3>
                        <span className="text-sm text-gray-500">{item.timestamp ? new Date(item.timestamp).toLocaleString() : 'Now'}</span>
                      </div>
                      
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <span>Driver: <strong>{item.driverName || 'Unknown'}</strong></span>
                        <span>Vehicle: <strong>{item.vehicleNumber || 'N/A'}</strong></span>
                        <span>Slot: <strong>{item.slotCode || 'N/A'}</strong></span>
                        {item.amount && <span>Amount: <strong className="text-green-600">₹{item.amount}</strong></span>}
                      </div>
                    </div>
                  </div>
                </div>
              )) : (
                <div className="text-center py-12 text-gray-500">
                  <p>No activity data available</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Slots Management Tab */}
        {activeTab === 'slots' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900">Slot Management</h2>
              <div className="text-sm text-gray-500">Total Slots: {slots.length}</div>
            </div>

            {/* Create Slot Form */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Create New Slot</h3>
              
              <form onSubmit={handleCreateSlot} className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Slot Code</label>
                  <input
                    type="text"
                    value={newSlot.code}
                    onChange={(e) => setNewSlot({...newSlot, code: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., A1, B2"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Level</label>
                  <input
                    type="number"
                    value={newSlot.level}
                    onChange={(e) => setNewSlot({...newSlot, level: parseInt(e.target.value)})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    min="1"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                  <input
                    type="text"
                    value={newSlot.locationDescription}
                    onChange={(e) => setNewSlot({...newSlot, locationDescription: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Near entrance"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Price/Hour (₹)</label>
                  <input
                    type="number"
                    value={newSlot.pricePerHour}
                    onChange={(e) => setNewSlot({...newSlot, pricePerHour: parseFloat(e.target.value)})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    min="1"
                    required
                  />
                </div>
                
                <div className="md:col-span-4">
                  <button
                    type="submit"
                    className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg font-medium transition-colors"
                  >
                    Create Slot
                  </button>
                </div>
              </form>
            </div>

            {/* Slots Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {slots.map((slot) => (
                <div key={slot.id} className={`rounded-2xl shadow-lg border-2 p-6 ${
                  slot.available ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'
                }`}>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-lg text-gray-900">{slot.code}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      slot.available ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {slot.available ? 'Available' : 'Occupied'}
                    </span>
                  </div>
                  
                  <div className="space-y-2 text-sm text-gray-600">
                    <p><span className="font-medium">Level:</span> {slot.level}</p>
                    <p><span className="font-medium">Location:</span> {slot.locationDescription}</p>
                    <p className="font-semibold text-blue-600">₹{slot.pricePerHour}/hour</p>
                  </div>
                  
                  <button
                    onClick={() => handleDeleteSlot(slot.id)}
                    className="mt-4 w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg font-medium transition-colors"
                    disabled={!slot.available}
                  >
                    {slot.available ? 'Delete Slot' : 'Cannot Delete (Occupied)'}
                  </button>
                </div>
              ))}
            </div>

            {slots.length === 0 && (
              <div className="text-center py-12 text-gray-500">
                <div className="text-6xl mb-4">🅿️</div>
                <p className="text-lg font-medium">No parking slots created yet</p>
                <p className="text-sm">Create your first slot using the form above</p>
              </div>
            )}
          </div>
        )}

        {/* Create Slot Form */}
        {activeTab === 'create-slot' && (
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Create New Slot</h2>
              
              <form onSubmit={handleCreateSlot} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Slot Code</label>
                  <input
                    type="text"
                    value={newSlot.code}
                    onChange={(e) => setNewSlot({...newSlot, code: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Level</label>
                  <input
                    type="number"
                    value={newSlot.level}
                    onChange={(e) => setNewSlot({...newSlot, level: parseInt(e.target.value)})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Location Description</label>
                  <input
                    type="text"
                    value={newSlot.locationDescription}
                    onChange={(e) => setNewSlot({...newSlot, locationDescription: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Price per Hour (₹)</label>
                  <input
                    type="number"
                    value={newSlot.pricePerHour}
                    onChange={(e) => setNewSlot({...newSlot, pricePerHour: parseFloat(e.target.value)})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
                
                <div className="flex gap-4">
                  <button
                    type="submit"
                    className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-lg font-medium transition-colors"
                  >
                    Create Slot
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('slots')}
                    className="flex-1 bg-gray-500 hover:bg-gray-600 text-white py-3 rounded-lg font-medium transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
