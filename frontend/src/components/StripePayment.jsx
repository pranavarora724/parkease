import { useState } from 'react'

const MockStripePayment = ({ booking, onSuccess, onError }) => {
  const [processing, setProcessing] = useState(false)
  const [cardData, setCardData] = useState({
    number: '',
    expiry: '',
    cvc: '',
    zip: ''
  })

  const handleSubmit = async (event) => {
    event.preventDefault()

    // Validate test card data
    const cleanCardNumber = cardData.number.replace(/\s/g, '')
    if (cleanCardNumber !== '4242424242424242') {
      onError('Please use the test card number: 4242 4242 4242 4242')
      return
    }

    if (!cardData.expiry || !cardData.cvc || !cardData.zip) {
      onError('Please fill in all card details')
      return
    }

    setProcessing(true)

    // Simulate payment processing
    setTimeout(() => {
      onSuccess({
        paymentMethodId: 'pm_test_' + Math.random().toString(36).substr(2, 9),
        amount: booking.amount,
        currency: 'inr'
      })
      setProcessing(false)
    }, 2000)
  }

  const formatCardNumber = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '')
    const matches = v.match(/\d{4,16}/g)
    const match = matches && matches[0] || ''
    const parts = []
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4))
    }
    if (parts.length) {
      return parts.join(' ')
    } else {
      return v
    }
  }

  const formatExpiry = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '')
    if (v.length >= 2) {
      return v.substring(0, 2) + '/' + v.substring(2, 4)
    }
    return v
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
          <span className="text-sm font-medium text-blue-800">Demo Stripe Payment</span>
        </div>
        <div className="text-sm text-blue-700 space-y-1">
          <p><strong>Card:</strong> 4242 4242 4242 4242</p>
          <p><strong>MM/YY:</strong> 12/34 (any future date)</p>
          <p><strong>CVC:</strong> 123 (any 3 digits)</p>
          <p><strong>ZIP:</strong> 12345 (any 5 digits)</p>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-4 space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Card Number
          </label>
          <input
            type="text"
            placeholder="4242 4242 4242 4242"
            value={cardData.number}
            onChange={(e) => setCardData({...cardData, number: formatCardNumber(e.target.value)})}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            maxLength="19"
          />
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              MM/YY
            </label>
            <input
              type="text"
              placeholder="12/34"
              value={cardData.expiry}
              onChange={(e) => setCardData({...cardData, expiry: formatExpiry(e.target.value)})}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              maxLength="5"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              CVC
            </label>
            <input
              type="text"
              placeholder="123"
              value={cardData.cvc}
              onChange={(e) => setCardData({...cardData, cvc: e.target.value.replace(/[^0-9]/g, '')})}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              maxLength="3"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              ZIP
            </label>
            <input
              type="text"
              placeholder="12345"
              value={cardData.zip}
              onChange={(e) => setCardData({...cardData, zip: e.target.value.replace(/[^0-9]/g, '')})}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              maxLength="5"
            />
          </div>
        </div>
      </div>

      <button
        type="submit"
        disabled={processing}
        className={`w-full py-3 px-4 rounded-lg font-medium transition-colors ${
          processing
            ? 'bg-gray-400 cursor-not-allowed'
            : 'bg-primary-600 hover:bg-primary-700 text-white'
        }`}
      >
        {processing ? 'Processing...' : `Pay ₹${booking.amount}`}
      </button>
    </form>
  )
}

export default MockStripePayment
