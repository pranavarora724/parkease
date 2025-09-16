import axios from 'axios'

export const api = axios.create({
	baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8085',
})

export const register = (payload) => api.post('/auth/register', payload).then(r => r.data)
export const login = (payload) => api.post('/auth/login', payload).then(r => r.data)

export const getAllSlots = () => api.get('/api/slots').then(r => r.data)
export const getAvailableSlots = () => api.get('/api/slots/available').then(r => r.data)

export const createBooking = (payload) => api.post('/api/bookings', payload).then(r => r.data)
export const confirmPayment = (id) => api.post(`/api/bookings/${id}/confirm-payment`).then(r => r.data)

export const getBookings = (vehicleNumber) => api.get('/api/bookings', { params: { vehicleNumber } }).then(r => r.data)
export const getMyBookings = () => api.get('/api/bookings/my').then(r => r.data)

export const cancelBooking = (id) => api.delete(`/api/bookings/${id}`)
export const makeSlotAvailable = (id) => api.delete(`/api/admin/bookings/${id}/make-available`)

// Admin APIs
export const getAdminStats = () => api.get('/api/admin/stats').then(r => r.data)
export const getAllBookings = () => api.get('/api/admin/bookings').then(r => r.data)
export const createSlot = (payload) => api.post('/api/admin/slots', payload).then(r => r.data)
export const deleteSlot = (id) => api.delete(`/api/admin/slots/${id}`)
export const getAllUsers = () => api.get('/api/admin/users').then(r => r.data)
export const getPaymentHistory = () => api.get('/api/admin/payments').then(r => r.data)
export const getRecentActivity = () => api.get('/api/admin/activity').then(r => r.data)


