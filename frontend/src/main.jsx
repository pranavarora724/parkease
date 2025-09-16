import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import Landing from './pages/Landing.jsx'
import Slots from './pages/Slots.jsx'
import MyBookings from './pages/MyBookings.jsx'
import Login from './pages/auth/Login.jsx'
import Register from './pages/auth/Register.jsx'
import AdminDashboard from './pages/dash/AdminDashboard.jsx'
import DriverHome from './pages/dash/DriverHome.jsx'
import DashboardLayout from './pages/dash/DashboardLayout.jsx'
import Payment from './pages/dash/Payment.jsx'

const router = createBrowserRouter([
	{ path: '/', element: <App />, children: [
		{ index: true, element: <Landing /> },
		{ path: 'login', element: <Login /> },
		{ path: 'register', element: <Register /> },
	]},
	{ path: '/admin', element: <DashboardLayout role="ADMIN" />, children: [
		{ index: true, element: <AdminDashboard /> },
	]},
	{ path: '/driver', element: <DashboardLayout role="DRIVER" />, children: [
		{ index: true, element: <DriverHome /> },
		{ path: 'slots', element: <Slots /> },
		{ path: 'bookings', element: <MyBookings /> },
		{ path: 'pay/:id', element: <Payment /> },
	]},
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
