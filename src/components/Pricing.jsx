import { useState, useEffect, useRef } from 'react'
import BookingModal from './BookingModal'

const Pricing = () => {
  const [mode, setMode] = useState('offline')
  const [isVisible, setIsVisible] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedBatch, setSelectedBatch] = useState('')
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const handleBooking = (batch) => {
    setSelectedBatch(batch)
    setIsModalOpen(true)
  }

  const batches = [
    {
      tag: 'POPULAR',
      name: 'Morning Batch',
      time: '6:30 AM - 7:30 AM',
      offlinePrice: '₹3,999',
      onlinePrice: '₹2,999',
      features: ['Perfect for early risers', 'Energize your day', 'Small group sessions'],
      gradient: 'from-[#4a9b8e] to-[#2d3e50]'
    },
    {
      tag: 'BEST VALUE',
      name: 'Evening Batch',
      time: '7:00 PM - 8:00 PM',
      offlinePrice: '₹3,999',
      onlinePrice: '₹2,999',
      features: ['Unwind after work', 'Stress relief focus', 'Community atmosphere'],
      gradient: 'from-[#4a9b8e] to-[#2d3e50]'
    },
    {
      tag: 'WEEKEND',
      name: 'Weekend Batch',
      time: '9:00 AM - 10:30 AM',
      offlinePrice: '₹2,499',
      onlinePrice: '₹1,999',
      features: ['Extended 90-min sessions', 'Sat-Sun only', 'Deep practice'],
      gradient: 'from-[#2d3e50] to-[#4a9b8e]'
    },
    {
      tag: 'KIDS',
      name: 'Kids Yoga',
      time: '5:00 PM - 6:00 PM',
      offlinePrice: '₹3,499',
      onlinePrice: '₹2,499',
      features: ['Ages 8-15 years', 'Fun & engaging', 'Build healthy habits'],
      gradient: 'from-[#4a9b8e] to-[#2d3e50]'
    },
    {
      tag: 'PRENATAL',
      name: 'Prenatal Yoga',
      time: '10:00 AM - 11:00 AM',
      offlinePrice: '₹4,499',
      onlinePrice: '₹3,499',
      features: ['Expecting mothers', 'Safe & gentle', 'Expert guidance'],
      gradient: 'from-[#4a9b8e] to-[#2d3e50]'
    },
    {
      tag: 'SENIOR',
      name: 'Senior Citizens',
      time: '8:00 AM - 9:00 AM',
      offlinePrice: '₹3,299',
      onlinePrice: '₹2,499',
      features: ['60+ years', 'Low-impact practice', 'Joint health focus'],
      gradient: 'from-[#4a9b8e] to-[#2d3e50]'
    },
  ]

  return (
    <section id="pricing" ref={sectionRef} className="py-32 px-6 bg-gradient-to-b from-[#f4f1ea] to-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className={`inline-block px-6 py-2 bg-[#4a9b8e]/10 border border-[#4a9b8e]/20 text-[#4a9b8e] sans text-xs tracking-[0.3em] uppercase mb-6 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            Choose Your Path
          </span>
          
          <h2 className={`serif text-5xl md:text-7xl font-light text-[#1a2332] mb-8 transition-all duration-1000 delay-100 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            Classes & Pricing
          </h2>
          
          {/* Toggle Switch */}
          <div className={`inline-flex items-center gap-6 mt-8 p-2 bg-white rounded-full shadow-lg transition-all duration-1000 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <button
              onClick={() => setMode('offline')}
              className={`px-8 py-3 rounded-full sans text-xs tracking-[0.2em] transition-all duration-300 ${
                mode === 'offline' 
                  ? 'bg-gradient-to-r from-[#4a9b8e] to-[#2d3e50] text-white shadow-lg' 
                  : 'text-[#6b7280] hover:text-[#1a2332]'
              }`}
            >
              IN-STUDIO
            </button>
            <button
              onClick={() => setMode('online')}
              className={`px-8 py-3 rounded-full sans text-xs tracking-[0.2em] transition-all duration-300 ${
                mode === 'online' 
                  ? 'bg-gradient-to-r from-[#4a9b8e] to-[#2d3e50] text-white shadow-lg' 
                  : 'text-[#6b7280] hover:text-[#1a2332]'
              }`}
            >
              ONLINE
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {batches.map((batch, index) => (
            <div
              key={index}
              className={`group relative bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-700 hover:-translate-y-2 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Top gradient bar */}
              <div className={`h-2 bg-gradient-to-r ${batch.gradient}`} />
              
              {/* Tag */}
              <div className="absolute top-6 right-6 z-10">
                <span className={`inline-block px-4 py-1 bg-gradient-to-r ${batch.gradient} text-white sans text-xs tracking-[0.2em] rounded-full shadow-lg`}>
                  {batch.tag}
                </span>
              </div>

              <div className="p-8">
                <h3 className="serif text-3xl font-light text-[#1a2332] mb-2 mt-6">
                  {batch.name}
                </h3>
                
                <p className="text-[#6b7280] mb-6 sans text-sm">
                  {batch.time}
                </p>
                
                <div className="mb-8 pb-8 border-b-2 border-[#e8e4dc]">
                  <div className="flex items-baseline gap-2">
                    <span className="serif text-5xl font-light text-[#1a2332]">
                      {mode === 'online' ? batch.onlinePrice : batch.offlinePrice}
                    </span>
                    <span className="text-[#6b7280] sans text-sm">/month</span>
                  </div>
                  <p className="text-[#4a9b8e] sans text-xs mt-2 tracking-wider">
                    {mode === 'online' ? 'LIVE ONLINE SESSIONS' : 'IN-STUDIO CLASSES'}
                  </p>
                </div>
                
                <ul className="space-y-3 mb-8">
                  {batch.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-[#4a9b8e] flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-[#6b7280] text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <button
                  onClick={() => handleBooking(batch.name)}
                  className={`w-full py-4 bg-gradient-to-r ${batch.gradient} text-white sans text-xs tracking-[0.2em] hover:shadow-xl transition-all duration-300 rounded-lg`}
                >
                  BOOK NOW
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className={`mt-16 text-center transition-all duration-1000 delay-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="inline-flex items-center lg:gap-8 p-8 bg-white rounded-xl shadow-lg">
            <div className="flex items-center gap-3">
              <svg className="w-6 h-6 text-[#4a9b8e]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-[#6b7280] sans text-xs sm:text-sm">Free Trial Class</span>
            </div>
            <div className="flex items-center gap-3">
              <svg className="w-6 h-6 text-[#4a9b8e]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-[#6b7280] sans text-xs sm:text-sm">No Hidden Fees</span>
            </div>
            <div className="flex items-center gap-3">
              <svg className="w-6 h-6 text-[#4a9b8e]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-[#6b7280] sans text-xs sm:text-sm">Cancel Anytime</span>
            </div>
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      <BookingModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        selectedBatch={selectedBatch}
        selectedMode={mode}
      />
    </section>
  )
}

export default Pricing
