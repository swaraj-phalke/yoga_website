import { useState, useEffect } from 'react'

const AdminDashboard = () => {
  const [bookings, setBookings] = useState([])
  const [filter, setFilter] = useState('all') // all, pending, confirmed, cancelled
  const [searchTerm, setSearchTerm] = useState('')
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  // Demo credentials - In production, use proper authentication
  const ADMIN_EMAIL = 'admin@example.com'
  const ADMIN_PASSWORD = 'admin123'

  useEffect(() => {
    // Load bookings from localStorage
    const savedBookings = localStorage.getItem('yogaBookings')
    if (savedBookings) {
      setBookings(JSON.parse(savedBookings))
    }
  }, [])

  const handleLogin = (e) => {
    e.preventDefault()
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      setIsAuthenticated(true)
      setEmail('')
      setPassword('')
    } else {
      alert('Incorrect email or password!')
    }
  }

  const updateBookingStatus = (id, status) => {
    const updatedBookings = bookings.map(booking =>
      booking.id === id ? { ...booking, status } : booking
    )
    setBookings(updatedBookings)
    localStorage.setItem('yogaBookings', JSON.stringify(updatedBookings))
  }

  const deleteBooking = (id) => {
    if (window.confirm('Are you sure you want to delete this booking?')) {
      const updatedBookings = bookings.filter(booking => booking.id !== id)
      setBookings(updatedBookings)
      localStorage.setItem('yogaBookings', JSON.stringify(updatedBookings))
    }
  }

  const sendWhatsAppMessage = (booking, messageType) => {
    const messages = {
      confirm: `Hello ${booking.name}! 🙏

Your yoga class booking has been CONFIRMED! ✅

📋 Booking Details:
• Batch: ${booking.batch}
• Mode: ${booking.mode.toUpperCase()}
• Booking ID: ${booking.id}

We're excited to have you join us at Divine Bliss Yoga! 

For any questions, feel free to reach out.

Namaste 🧘‍♀️`,
      
      reminder: `Hello ${booking.name}! 🙏

This is a friendly reminder about your upcoming yoga class:

📋 Class Details:
• Batch: ${booking.batch}
• Mode: ${booking.mode.toUpperCase()}

See you soon at Divine Bliss Yoga!

Namaste 🧘‍♀️`,
      
      followup: `Hello ${booking.name}! 🙏

Thank you for your interest in Divine Bliss Yoga!

We received your booking request for ${booking.batch} (${booking.mode.toUpperCase()}).

Our team will contact you shortly to complete your registration.

Have a great day!

Namaste 🧘‍♀️`
    }

    const message = messages[messageType]
    const whatsappNumber = booking.whatsapp.replace(/\D/g, '')
    const whatsappUrl = `https://wa.me/91${whatsappNumber}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
  }

  const filteredBookings = bookings
    .filter(booking => {
      if (filter === 'all') return true
      return booking.status === filter
    })
    .filter(booking => {
      if (!searchTerm) return true
      return (
        booking.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        booking.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        booking.phone.includes(searchTerm) ||
        booking.batch.toLowerCase().includes(searchTerm.toLowerCase())
      )
    })

  const stats = {
    total: bookings.length,
    pending: bookings.filter(b => b.status === 'pending').length,
    confirmed: bookings.filter(b => b.status === 'confirmed').length,
    cancelled: bookings.filter(b => b.status === 'cancelled').length,
  }

  // Login Screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#2d3e50] via-[#1a2332] to-[#2d3e50] flex items-center justify-center p-6">
        <div className="bg-white rounded-2xl shadow-2xl p-10 max-w-md w-full">
          <div className="text-center mb-8">
            <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-[#4a9b8e] to-[#d4a574] rounded-full flex items-center justify-center">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h1 className="serif text-4xl font-light text-[#1a2332] mb-2">Admin Login</h1>
            <p className="text-[#6b7280]">Divine Bliss Yoga Dashboard</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block sans text-sm font-medium text-[#1a2332] mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-5 py-3.5 bg-[#f4f1ea] border-2 border-transparent focus:border-[#4a9b8e] focus:outline-none transition-colors rounded-lg"
                placeholder="admin@example.com"
                required
              />
            </div>

            <div>
              <label className="block sans text-sm font-medium text-[#1a2332] mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-5 py-3.5 bg-[#f4f1ea] border-2 border-transparent focus:border-[#4a9b8e] focus:outline-none transition-colors rounded-lg"
                placeholder="Enter admin password"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-gradient-to-r from-[#4a9b8e] to-[#2d3e50] text-white sans text-sm tracking-[0.2em] hover:shadow-2xl transition-all duration-300 rounded-lg font-medium"
            >
              LOGIN
            </button>

            <p className="text-center text-xs text-[#6b7280] mt-4">
              Demo Credentials:<br/>
              Email: admin@example.com | Password: admin123
            </p>
          </form>
        </div>
      </div>
    )
  }

  // Admin Dashboard
  return (
    <div className="min-h-screen bg-[#f4f1ea]">
      {/* Header */}
      <header className="bg-gradient-to-r from-[#2d3e50] to-[#1a2332] text-white py-6 px-6 shadow-xl">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="serif text-2xl md:text-3xl font-light mb-1">Admin Dashboard</h1>
              <p className="text-gray-400 text-xs md:text-sm">Divine Bliss Yoga - Booking Management</p>
            </div>
            <div className="flex items-center gap-2 md:gap-4">
              <a
                href="/"
                className="flex-1 md:flex-none px-4 md:px-6 py-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors text-xs md:text-sm text-center"
              >
                View Website
              </a>
              <button
                onClick={() => setIsAuthenticated(false)}
                className="flex-1 md:flex-none px-4 md:px-6 py-2 bg-red-500/20 hover:bg-red-500/30 rounded-lg transition-colors text-xs md:text-sm"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto p-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-lg border-l-4 border-[#4a9b8e]">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[#6b7280] text-sm mb-1">Total Bookings</p>
                <p className="text-3xl font-bold text-[#1a2332]">{stats.total}</p>
              </div>
              <div className="w-12 h-12 bg-[#4a9b8e]/10 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-[#4a9b8e]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg border-l-4 border-yellow-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[#6b7280] text-sm mb-1">Pending</p>
                <p className="text-3xl font-bold text-[#1a2332]">{stats.pending}</p>
              </div>
              <div className="w-12 h-12 bg-yellow-500/10 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg border-l-4 border-green-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[#6b7280] text-sm mb-1">Confirmed</p>
                <p className="text-3xl font-bold text-[#1a2332]">{stats.confirmed}</p>
              </div>
              <div className="w-12 h-12 bg-green-500/10 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg border-l-4 border-red-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[#6b7280] text-sm mb-1">Cancelled</p>
                <p className="text-3xl font-bold text-[#1a2332]">{stats.cancelled}</p>
              </div>
              <div className="w-12 h-12 bg-red-500/10 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="bg-white rounded-xl p-6 shadow-lg mb-6">
          <div className="flex flex-col gap-4">
            {/* Filter Buttons - 2 per row on mobile, all in one row on desktop */}
            <div className="grid grid-cols-2 md:flex md:flex-row gap-2">
              <button
                onClick={() => setFilter('all')}
                className={`px-4 py-2 rounded-lg transition-all text-sm ${
                  filter === 'all'
                    ? 'bg-gradient-to-r from-[#4a9b8e] to-[#2d3e50] text-white'
                    : 'bg-gray-100 text-[#6b7280] hover:bg-gray-200'
                }`}
              >
                All ({stats.total})
              </button>
              <button
                onClick={() => setFilter('pending')}
                className={`px-4 py-2 rounded-lg transition-all text-sm ${
                  filter === 'pending'
                    ? 'bg-yellow-500 text-white'
                    : 'bg-gray-100 text-[#6b7280] hover:bg-gray-200'
                }`}
              >
                Pending ({stats.pending})
              </button>
              <button
                onClick={() => setFilter('confirmed')}
                className={`px-4 py-2 rounded-lg transition-all text-sm ${
                  filter === 'confirmed'
                    ? 'bg-green-500 text-white'
                    : 'bg-gray-100 text-[#6b7280] hover:bg-gray-200'
                }`}
              >
                Confirmed ({stats.confirmed})
              </button>
              <button
                onClick={() => setFilter('cancelled')}
                className={`px-4 py-2 rounded-lg transition-all text-sm ${
                  filter === 'cancelled'
                    ? 'bg-red-500 text-white'
                    : 'bg-gray-100 text-[#6b7280] hover:bg-gray-200'
                }`}
              >
                Cancelled ({stats.cancelled})
              </button>
            </div>

            {/* Search Bar */}
            <div className="relative w-full">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search bookings..."
                className="w-full px-5 py-2 pl-10 bg-[#f4f1ea] border-2 border-transparent focus:border-[#4a9b8e] focus:outline-none rounded-lg"
              />
              <svg className="w-5 h-5 text-[#6b7280] absolute left-3 top-1/2 transform -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Bookings Table */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          {filteredBookings.length === 0 ? (
            <div className="text-center py-16">
              <svg className="w-16 h-16 text-[#6b7280] mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
              <p className="text-[#6b7280] text-lg">No bookings found</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gradient-to-r from-[#2d3e50] to-[#1a2332] text-white">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider">Customer</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider">Contact</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider">Batch</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider">Mode</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider">Status</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredBookings.map((booking) => (
                    <tr key={booking.id} className="hover:bg-[#f4f1ea] transition-colors">
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-semibold text-[#1a2332]">{booking.name}</p>
                          <p className="text-sm text-[#6b7280]">{booking.email}</p>
                          <p className="text-xs text-[#6b7280] mt-1">ID: {booking.id}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="space-y-1">
                          <p className="text-sm text-[#6b7280]">📞 {booking.phone}</p>
                          <p className="text-sm text-[#4a9b8e]">💬 {booking.whatsapp}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm font-medium text-[#1a2332]">{booking.batch}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                          booking.mode === 'online'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-purple-100 text-purple-800'
                        }`}>
                          {booking.mode.toUpperCase()}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <select
                          value={booking.status}
                          onChange={(e) => updateBookingStatus(booking.id, e.target.value)}
                          className={`px-3 py-1 rounded-lg text-xs font-semibold border-2 ${
                            booking.status === 'pending'
                              ? 'bg-yellow-100 text-yellow-800 border-yellow-300'
                              : booking.status === 'confirmed'
                              ? 'bg-green-100 text-green-800 border-green-300'
                              : 'bg-red-100 text-red-800 border-red-300'
                          }`}
                        >
                          <option value="pending">Pending</option>
                          <option value="confirmed">Confirmed</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-wrap gap-2">
                          {/* WhatsApp Confirm */}
                          <button
                            onClick={() => sendWhatsAppMessage(booking, 'confirm')}
                            className="p-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors"
                            title="Send Confirmation"
                          >
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                            </svg>
                          </button>

                          {/* WhatsApp Reminder */}
                          <button
                            onClick={() => sendWhatsAppMessage(booking, 'reminder')}
                            className="p-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors"
                            title="Send Reminder"
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                          </button>

                          {/* WhatsApp Follow-up */}
                          <button
                            onClick={() => sendWhatsAppMessage(booking, 'followup')}
                            className="p-2 bg-[#4a9b8e] hover:bg-[#3a8b7e] text-white rounded-lg transition-colors"
                            title="Send Follow-up"
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                            </svg>
                          </button>

                          {/* Delete */}
                          <button
                            onClick={() => deleteBooking(booking.id)}
                            className="p-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors"
                            title="Delete Booking"
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard
