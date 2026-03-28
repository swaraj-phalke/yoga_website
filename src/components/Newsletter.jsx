import { useState, useEffect, useRef } from 'react'

const Newsletter = () => {
  const [email, setEmail] = useState('')
  const [isVisible, setIsVisible] = useState(false)
  const [submitted, setSubmitted] = useState(false)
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

  const handleSubmit = (e) => {
    e.preventDefault()
    if (email) {
      setSubmitted(true)
      setTimeout(() => {
        setEmail('')
        setSubmitted(false)
      }, 3000)
    }
  }

  return (
    <section ref={sectionRef} className="py-24 px-6 bg-gradient-to-br from-[#2d3e50] to-[#1a2332] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#4a9b8e] rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-3xl mx-auto text-center relative z-10">
        <h3 className={`serif text-4xl md:text-5xl font-light text-white mb-4 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          Stay Connected
        </h3>
        <p className={`sans text-lg text-gray-300 mb-8 transition-all duration-1000 delay-200 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          Receive wellness tips, class updates, and exclusive offers directly to your inbox
        </p>

        <form 
          onSubmit={handleSubmit}
          className={`flex flex-col sm:flex-row gap-4 max-w-xl mx-auto transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address"
            required
            className="flex-1 px-6 py-4 bg-white/10 backdrop-blur-sm border-2 border-white/20 focus:border-[#4a9b8e] focus:outline-none sans text-sm text-white placeholder-gray-400 rounded-lg"
          />
          <button
            type="submit"
            className="px-10 py-4 bg-gradient-to-r from-[#4a9b8e] to-[#d4a574] text-white sans text-sm tracking-[0.2em] hover:shadow-2xl transition-all duration-300 whitespace-nowrap rounded-lg font-medium"
          >
            {submitted ? 'SUBSCRIBED ✓' : 'SUBSCRIBE'}
          </button>
        </form>

        <p className="text-gray-400 text-sm mt-6">
          Join 500+ yoga enthusiasts receiving weekly wellness insights
        </p>
      </div>
    </section>
  )
}

export default Newsletter
