import { useEffect, useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { getAllSlots, createBooking } from '../lib/api'

export default function Slots() {
  const [slots, setSlots] = useState([])
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState({ driverName: '', vehicleNumber: '', startTime: '', hours: 1 })
  const [selected, setSelected] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  const endTimeIso = useMemo(() => {
    if (!form.startTime || !form.hours) return null
    const start = new Date(form.startTime)
    const end = new Date(start.getTime() + Number(form.hours) * 60 * 60 * 1000)
    return end.toISOString()
  }, [form.startTime, form.hours])

  const amountPreview = useMemo(() => {
    if (!selected || !form.hours) return 0
    return Math.max(1, Number(form.hours)) * (selected?.pricePerHour || 0)
  }, [selected, form.hours])

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getAllSlots()
        setSlots(data)
      } catch (err) {
        setError('Failed to load slots')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const navigate = useNavigate()
  const submit = async (e) => {
    e.preventDefault()
    if (!selected) {
      setError('Please select a parking slot')
      return
    }
    
    // Validate form fields
    if (!form.driverName.trim()) {
      setError('Driver name is required')
      return
    }
    
    if (!form.vehicleNumber.trim()) {
      setError('Vehicle number is required')
      return
    }
    
    if (!form.startTime) {
      setError('Start time is required')
      return
    }
    
    if (!form.hours || form.hours < 1) {
      setError('Duration must be at least 1 hour')
      return
    }
    
    // Check if start time is in the future
    const startTime = new Date(form.startTime)
    const now = new Date()
    if (startTime <= now) {
      setError('Start time must be in the future')
      return
    }
    
    setSubmitting(true)
    setError('')
    
    try {
      const payload = {
        slotId: selected.id,
        driverName: form.driverName.trim(),
        vehicleNumber: form.vehicleNumber.trim().toUpperCase(),
        startTime: startTime.toISOString(),
        endTime: endTimeIso,
      }
      
      // Store vehicle number in localStorage for MyBookings
      localStorage.setItem('vehicleNumber', form.vehicleNumber.trim().toUpperCase())
      
      const booking = await createBooking(payload)
      navigate(`/driver/pay/${booking.id}`, { state: { booking } })
    } catch (err) {
      setError(err?.response?.data?.error || 'Failed to create booking')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-[400px] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading available slots...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Parking Slots</h1>
          <p className="text-gray-600 mt-2">
            {slots.filter(s => s.available).length} available of {slots.length} total slots
          </p>
        </div>
        <div className="flex gap-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <span>Available ({slots.filter(s => s.available).length})</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <span>Booked ({slots.filter(s => !s.available).length})</span>
          </div>
        </div>
      </div>
      {error && !slots.length && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
          <p className="text-red-600">{error}</p>
        </div>
      )}

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Slots Grid */}
        <div className="lg:col-span-2">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {slots.map(slot => (
              <button 
                key={slot.id} 
                onClick={() => slot.available ? setSelected(slot) : null} 
                disabled={!slot.available}
                className={`p-6 rounded-2xl border-2 transition-all duration-200 text-left ${
                  !slot.available 
                    ? 'bg-gray-100 border-gray-300 cursor-not-allowed opacity-75' 
                    : selected?.id === slot.id 
                      ? 'border-primary-500 bg-primary-50 shadow-medium' 
                      : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-medium'
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${slot.available ? 'bg-green-500' : 'bg-red-500'}`}></div>
                    <span className="font-bold text-lg text-gray-900">{slot.code}</span>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    slot.available 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {slot.available ? 'Available' : 'Booked'}
                  </span>
                </div>
                <div className="text-sm text-gray-600 mb-3">
                  Level {slot.level} • {slot.locationDescription}
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-primary-600">₹{slot.pricePerHour}</span>
                  <span className="text-sm text-gray-500">/hour</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Booking Form */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl shadow-medium border border-gray-200 p-6 sticky top-6">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Book Your Slot</h3>
            
            {!selected && (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🚗</span>
                </div>
                <p className="text-gray-500">Select a parking slot to continue</p>
              </div>
            )}

            {selected && (
              <>
                <div className="bg-primary-50 border border-primary-200 rounded-lg p-4 mb-6">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-3 h-3 bg-primary-500 rounded-full"></div>
                    <span className="font-semibold text-primary-900">{selected.code}</span>
                  </div>
                  <p className="text-sm text-primary-700">
                    Level {selected.level} • {selected.locationDescription}
                  </p>
                  <p className="text-lg font-bold text-primary-900 mt-2">
                    ₹{selected.pricePerHour}/hour
                  </p>
                </div>

                <form onSubmit={submit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Driver Name</label>
                    <input 
                      required 
                      placeholder="Enter driver name" 
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                      value={form.driverName} 
                      onChange={e => setForm({...form, driverName: e.target.value})} 
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Vehicle Number</label>
                    <input 
                      required 
                      placeholder="Enter vehicle number" 
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                      value={form.vehicleNumber} 
                      onChange={e => setForm({...form, vehicleNumber: e.target.value})} 
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Start Time</label>
                    <input 
                      required 
                      type="datetime-local" 
                      min={new Date().toISOString().slice(0, 16)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                      value={form.startTime} 
                      onChange={e => setForm({...form, startTime: e.target.value})} 
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Duration (Hours)</label>
                    <input 
                      required 
                      type="number" 
                      min="1" 
                      step="1" 
                      placeholder="Number of hours" 
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                      value={form.hours} 
                      onChange={e => setForm({...form, hours: e.target.value})} 
                    />
                  </div>

                  {form.startTime && endTimeIso && (
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="text-sm text-gray-600 mb-2">Booking Summary:</div>
                      <div className="text-sm">
                        <div>Start: {new Date(form.startTime).toLocaleString()}</div>
                        <div>End: {new Date(endTimeIso).toLocaleString()}</div>
                        <div className="font-semibold text-lg text-primary-600 mt-2">
                          Total: ₹{amountPreview}
                        </div>
                      </div>
                    </div>
                  )}

                  {error && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                      <p className="text-red-600 text-sm">{error}</p>
                    </div>
                  )}

                  <button 
                    type="submit"
                    disabled={!selected || !endTimeIso || submitting}
                    className="w-full py-3 px-4 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-semibold rounded-xl shadow-medium hover:from-primary-600 hover:to-primary-700 hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                  >
                    {submitting ? 'Booking...' : `Book ${selected.code}`}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}


