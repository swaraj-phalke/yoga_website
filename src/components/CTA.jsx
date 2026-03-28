import { useEffect, useRef, useState } from 'react'
import BookingModal from './BookingModal'

const CTA = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)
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

  const handleBooking = () => {
    setIsModalOpen(true)
  }

  return (
    <section ref={sectionRef} className="relative py-40 px-6 bg-gradient-to-br from-[#4a9b8e] via-[#2d3e50] to-[#1a2332] overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 left-10 w-72 h-72 border-2 border-white rounded-full" />
        <div className="absolute bottom-10 right-10 w-96 h-96 border-2 border-white rounded-full" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#d4a574] rounded-full blur-3xl opacity-30" />
      </div>

      <div className="max-w-5xl mx-auto text-center relative z-10">
        <h2 
          className={`serif text-5xl md:text-7xl font-light text-white mb-8 leading-tight transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          Begin Your Journey to
          <span className="block text-[#d4a574] mt-2">Inner Transformation</span>
        </h2>
        
        <p 
          className={`sans text-xl md:text-2xl text-white/90 mb-12 font-light max-w-3xl mx-auto leading-relaxed transition-all duration-1000 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          Take the first step towards a healthier, more balanced life. Your body, mind, and soul will thank you.
        </p>
        
        <div className={`flex flex-col sm:flex-row gap-5 justify-center items-center transition-all duration-1000 delay-400 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <button
            onClick={handleBooking}
            className="group relative px-12 py-5 bg-white text-[#1a2332] sans text-sm tracking-[0.2em] overflow-hidden transition-all duration-500 hover:shadow-2xl rounded-lg font-medium"
          >
            <span className="relative z-10">START YOUR JOURNEY</span>
            <div className="absolute inset-0 bg-[#d4a574] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            <span className="absolute inset-0 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500 tracking-[0.2em] text-sm font-medium">
              START YOUR JOURNEY
            </span>
          </button>

          <button
            onClick={handleBooking}
            className="px-12 py-5 border-2 border-white/40 text-white sans text-sm tracking-[0.2em] hover:bg-white/10 hover:border-white transition-all duration-300 rounded-lg font-medium"
          >
            BOOK FREE TRIAL
          </button>
        </div>

        <div className={`mt-12 flex items-center justify-center gap-8 text-white/80 transition-all duration-1000 delay-600 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span className="text-sm">No commitment required</span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span className="text-sm">Expert guidance</span>
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      <BookingModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        selectedBatch=""
        selectedMode="offline"
      />
    </section>
  )
}

export default CTA
