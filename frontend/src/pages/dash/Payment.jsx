import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { useState } from 'react'
import { confirmPayment } from '../../lib/api'
import StripePayment from '../../components/StripePayment'

export default function Payment() {
  const { id } = useParams()
  const { state } = useLocation()
  const navigate = useNavigate()
  const booking = state?.booking
  const [paymentMethod, setPaymentMethod] = useState('stripe')
  const [processing, setProcessing] = useState(false)
  const [error, setError] = useState('')

  const handleStripeSuccess = async (paymentResult) => {
    setProcessing(true)
    try {
      // Confirm the booking after successful Stripe payment
      await confirmPayment(id)
      
      navigate('/driver', { 
        state: { 
          message: `Payment successful! Your parking slot ${booking.slot.code} has been confirmed. Total paid: ₹${booking.amount}` 
        } 
      })
    } catch (error) {
      console.error('Booking confirmation failed:', error)
      setError('Payment processed but booking confirmation failed. Please contact support.')
    } finally {
      setProcessing(false)
    }
  }

  const handleStripeError = (errorMessage) => {
    setError(errorMessage)
  }

  const handleSimplePayment = async () => {
    setProcessing(true)
    setError('')
    try {
      // Simulate payment processing delay
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Confirm the booking (this marks slot as occupied)
      await confirmPayment(id)
      
      navigate('/driver', { 
        state: { 
          message: `Payment successful! Your parking slot ${booking.slot.code} has been confirmed. Total paid: ₹${booking.amount}` 
        } 
      })
    } catch (error) {
      console.error('Payment failed:', error)
      setError('Payment failed. Please try again.')
    } finally {
      setProcessing(false)
    }
  }

  if (!booking) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-10">
        <div className="text-center">
          <div className="text-gray-500">Loading booking details...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <div className="bg-white rounded-2xl shadow-soft border border-gray-100 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-primary-600 to-primary-700 px-8 py-6">
          <h1 className="text-2xl font-bold text-white">Complete Payment</h1>
          <p className="text-primary-100 mt-1">Secure your parking slot</p>
        </div>

        {/* Booking Summary */}
        <div className="px-8 py-6 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Booking Summary</h2>
          <div className="bg-gray-50 rounded-xl p-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="text-sm text-gray-600">Parking Slot</span>
                <div className="font-bold text-lg text-gray-900">{booking.slot.code}</div>
              </div>
              <div>
                <span className="text-sm text-gray-600">Location</span>
                <div className="font-medium text-gray-900">Level {booking.slot.level}</div>
              </div>
              <div>
                <span className="text-sm text-gray-600">Start Time</span>
                <div className="font-medium text-gray-900">
                  {new Date(booking.startTime).toLocaleString()}
                </div>
              </div>
              <div>
                <span className="text-sm text-gray-600">End Time</span>
                <div className="font-medium text-gray-900">
                  {new Date(booking.endTime).toLocaleString()}
                </div>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="flex justify-between items-center">
                <span className="text-lg font-semibold text-gray-900">Total Amount</span>
                <span className="text-2xl font-bold text-primary-600">₹{booking.amount}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="px-8 py-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Payment Method</h2>
          
          {/* Payment Method Selection */}
          <div className="space-y-3 mb-6">
            <label className="flex items-center p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
              <input
                type="radio"
                name="paymentMethod"
                value="stripe"
                checked={paymentMethod === 'stripe'}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="text-primary-600 focus:ring-primary-500"
              />
              <div className="ml-3">
                <div className="font-medium text-gray-900">Credit/Debit Card (Stripe)</div>
                <div className="text-sm text-gray-600">Secure payment with Stripe (Test Mode)</div>
              </div>
            </label>
            
            <label className="flex items-center p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
              <input
                type="radio"
                name="paymentMethod"
                value="demo"
                checked={paymentMethod === 'demo'}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="text-primary-600 focus:ring-primary-500"
              />
              <div className="ml-3">
                <div className="font-medium text-gray-900">Demo Payment</div>
                <div className="text-sm text-gray-600">Simulate payment without card details</div>
              </div>
            </label>
          </div>

          {/* Error Display */}
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-600 text-sm">{error}</p>
            </div>
          )}

          {/* Payment Forms */}
          {paymentMethod === 'stripe' ? (
            <StripePayment
              booking={booking}
              onSuccess={handleStripeSuccess}
              onError={handleStripeError}
            />
          ) : (
            <div className="space-y-4">
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                  <span className="text-sm font-medium text-amber-800">Demo Mode</span>
                </div>
                <p className="text-sm text-amber-700">
                  This is a demonstration. No real money will be charged.
                </p>
              </div>
              
              <button
                onClick={handleSimplePayment}
                disabled={processing}
                className={`w-full py-3 px-4 rounded-lg font-medium transition-colors ${
                  processing
                    ? 'bg-gray-400 cursor-not-allowed'
                    : 'bg-primary-600 hover:bg-primary-700 text-white'
                }`}
              >
                {processing ? 'Processing Payment...' : `Pay ₹${booking.amount}`}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}



