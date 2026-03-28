import { useState, useEffect } from 'react'

const BookingModal = ({ isOpen, onClose, selectedBatch = '', selectedMode = 'offline' }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    whatsapp: '',
    batch: selectedBatch,
    mode: selectedMode,
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (isOpen) {
      setFormData(prev => ({
        ...prev,
        batch: selectedBatch,
        mode: selectedMode,
      }))
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
      setErrors({})
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen, selectedBatch, selectedMode])

  const batches = [
    { value: 'Morning Batch', label: 'Morning Batch (6:30 AM - 7:30 AM)' },
    { value: 'Evening Batch', label: 'Evening Batch (7:00 PM - 8:00 PM)' },
    { value: 'Weekend Batch', label: 'Weekend Batch (9:00 AM - 10:30 AM)' },
    { value: 'Kids Yoga', label: 'Kids Yoga (5:00 PM - 6:00 PM)' },
    { value: 'Prenatal Yoga', label: 'Prenatal Yoga (10:00 AM - 11:00 AM)' },
    { value: 'Senior Citizens', label: 'Senior Citizens (8:00 AM - 9:00 AM)' },
  ]

  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid'
    }
    
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required'
    } else if (!/^[0-9]{10}$/.test(formData.phone)) {
      newErrors.phone = 'Phone number must be 10 digits'
    }
    
    if (!formData.whatsapp.trim()) {
      newErrors.whatsapp = 'WhatsApp number is required'
    } else if (!/^[0-9]{10}$/.test(formData.whatsapp)) {
      newErrors.whatsapp = 'WhatsApp number must be 10 digits'
    }
    
    if (!formData.batch) {
      newErrors.batch = 'Please select a batch'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }))
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }
    
    // Create booking object with unique ID and timestamp
    const booking = {
      id: `BK${Date.now()}${Math.random().toString(36).substr(2, 5).toUpperCase()}`,
      ...formData,
      status: 'pending',
      createdAt: new Date().toISOString(),
    }
    
    // Save to localStorage
    const existingBookings = JSON.parse(localStorage.getItem('yogaBookings') || '[]')
    existingBookings.push(booking)
    localStorage.setItem('yogaBookings', JSON.stringify(existingBookings))
    
    // Here you would typically also send the data to your backend
    console.log('Form submitted:', booking)
    
    // Show success message
    setSubmitted(true)
    
    // Reset after 4 seconds
    setTimeout(() => {
      setSubmitted(false)
      setFormData({
        name: '',
        email: '',
        phone: '',
        whatsapp: '',
        batch: '',
        mode: 'offline',
        message: '',
      })
      onClose()
    }, 4000)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fadeIn">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-[#1a2332]/90 backdrop-blur-md"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-2xl animate-slideUp">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-[#6b7280] hover:text-[#1a2332] transition-colors z-10 bg-white rounded-full p-2 shadow-lg"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {!submitted ? (
          <div className="p-8 md:p-12">
            {/* Header */}
            <div className="text-center mb-10">
              <div className="inline-block px-6 py-2 bg-[#4a9b8e]/10 border border-[#4a9b8e]/20 text-[#4a9b8e] sans text-xs tracking-[0.3em] uppercase mb-6">
                Start Your Journey
              </div>
              <h2 className="serif text-4xl md:text-5xl font-light text-[#1a2332] mb-3">
                Book Your Class
              </h2>
              <p className="sans text-[#6b7280]">
                Fill in your details and we'll get back to you shortly
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div>
                <label className="block sans text-sm font-medium text-[#1a2332] mb-2">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`w-full px-5 py-3.5 bg-[#f4f1ea] border-2 ${errors.name ? 'border-red-500' : 'border-transparent'} focus:border-[#4a9b8e] focus:outline-none transition-colors rounded-lg`}
                  placeholder="Enter your full name"
                />
                {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name}</p>}
              </div>

              {/* Email */}
              <div>
                <label className="block sans text-sm font-medium text-[#1a2332] mb-2">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full px-5 py-3.5 bg-[#f4f1ea] border-2 ${errors.email ? 'border-red-500' : 'border-transparent'} focus:border-[#4a9b8e] focus:outline-none transition-colors rounded-lg`}
                  placeholder="your.email@example.com"
                />
                {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email}</p>}
              </div>

              {/* Phone & WhatsApp in Grid */}
              <div className="grid md:grid-cols-2 gap-6">
                {/* Phone */}
                <div>
                  <label className="block sans text-sm font-medium text-[#1a2332] mb-2">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className={`w-full px-5 py-3.5 bg-[#f4f1ea] border-2 ${errors.phone ? 'border-red-500' : 'border-transparent'} focus:border-[#4a9b8e] focus:outline-none transition-colors rounded-lg`}
                    placeholder="10-digit number"
                  />
                  {errors.phone && <p className="mt-1 text-sm text-red-500">{errors.phone}</p>}
                </div>

                {/* WhatsApp */}
                <div>
                  <label className="block sans text-sm font-medium text-[#1a2332] mb-2">
                    WhatsApp Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    name="whatsapp"
                    value={formData.whatsapp}
                    onChange={handleChange}
                    className={`w-full px-5 py-3.5 bg-[#f4f1ea] border-2 ${errors.whatsapp ? 'border-red-500' : 'border-transparent'} focus:border-[#4a9b8e] focus:outline-none transition-colors rounded-lg`}
                    placeholder="10-digit number"
                  />
                  {errors.whatsapp && <p className="mt-1 text-sm text-red-500">{errors.whatsapp}</p>}
                </div>
              </div>

              {/* Batch Selection */}
              <div>
                <label className="block sans text-sm font-medium text-[#1a2332] mb-2">
                  Select Batch <span className="text-red-500">*</span>
                </label>
                <select
                  name="batch"
                  value={formData.batch}
                  onChange={handleChange}
                  className={`w-full px-5 py-3.5 bg-[#f4f1ea] border-2 ${errors.batch ? 'border-red-500' : 'border-transparent'} focus:border-[#4a9b8e] focus:outline-none transition-colors rounded-lg`}
                >
                  <option value="">Choose your preferred batch</option>
                  {batches.map((batch) => (
                    <option key={batch.value} value={batch.value}>
                      {batch.label}
                    </option>
                  ))}
                </select>
                {errors.batch && <p className="mt-1 text-sm text-red-500">{errors.batch}</p>}
              </div>

              {/* Mode Selection */}
              <div>
                <label className="block sans text-sm font-medium text-[#1a2332] mb-3">
                  Class Mode <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-2 gap-4">
                  <label className="cursor-pointer">
                    <input
                      type="radio"
                      name="mode"
                      value="offline"
                      checked={formData.mode === 'offline'}
                      onChange={handleChange}
                      className="sr-only"
                    />
                    <div className={`px-6 py-4 text-center border-2 rounded-lg transition-all ${
                      formData.mode === 'offline'
                        ? 'border-[#4a9b8e] bg-[#4a9b8e] text-white shadow-lg'
                        : 'border-[#e8e4dc] bg-white text-[#1a2332] hover:border-[#4a9b8e]'
                    }`}>
                      <span className="sans text-sm font-medium tracking-wider">IN-STUDIO</span>
                    </div>
                  </label>
                  <label className="cursor-pointer">
                    <input
                      type="radio"
                      name="mode"
                      value="online"
                      checked={formData.mode === 'online'}
                      onChange={handleChange}
                      className="sr-only"
                    />
                    <div className={`px-6 py-4 text-center border-2 rounded-lg transition-all ${
                      formData.mode === 'online'
                        ? 'border-[#d4a574] bg-[#d4a574] text-white shadow-lg'
                        : 'border-[#e8e4dc] bg-white text-[#1a2332] hover:border-[#d4a574]'
                    }`}>
                      <span className="sans text-sm font-medium tracking-wider">ONLINE</span>
                    </div>
                  </label>
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="block sans text-sm font-medium text-[#1a2332] mb-2">
                  Additional Message (Optional)
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="4"
                  className="w-full px-5 py-3.5 bg-[#f4f1ea] border-2 border-transparent focus:border-[#4a9b8e] focus:outline-none transition-colors resize-none rounded-lg"
                  placeholder="Any specific requirements or questions..."
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-[#4a9b8e] to-[#2d3e50] text-white sans text-sm tracking-[0.2em] hover:shadow-2xl transition-all duration-300 rounded-lg font-medium"
              >
                SUBMIT BOOKING REQUEST
              </button>

              <p className="text-center text-sm text-[#6b7280] mt-4">
                We'll contact you on WhatsApp within 24 hours
              </p>
            </form>
          </div>
        ) : (
          // Success Message
          <div className="p-8 md:p-12 text-center">
            <div className="mb-8">
              <div className="w-24 h-24 mx-auto bg-gradient-to-br from-[#4a9b8e] to-[#d4a574] rounded-full flex items-center justify-center animate-pulse">
                <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            </div>
            
            <h3 className="serif text-5xl font-light text-[#1a2332] mb-4">
              Thank You!
            </h3>
            
            <p className="text-xl text-[#6b7280] mb-3">
              Your booking request has been received successfully.
            </p>
            
            <div className="inline-flex items-center gap-3 px-6 py-3 bg-[#4a9b8e]/10 rounded-full mb-8">
              <svg className="w-6 h-6 text-[#4a9b8e]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              <span className="text-[#4a9b8e] font-medium sans text-sm">We'll contact you on WhatsApp soon</span>
            </div>

            <p className="text-[#6b7280] text-sm">
              Booking ID: #{Math.random().toString(36).substr(2, 9).toUpperCase()}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default BookingModal
