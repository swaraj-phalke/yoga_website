import { useEffect, useRef, useState } from 'react'

const About = () => {
  const [isVisible, setIsVisible] = useState(false)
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

  return (
    <section ref={sectionRef} className="relative py-32 px-6 bg-gradient-to-b from-[#f4f1ea] to-white overflow-hidden">
      {/* Animated mandala background */}
      <div className="absolute top-1/2 right-10 transform -translate-y-1/2 opacity-5">
        <svg className="rotate-slow w-[500px] h-[500px]" viewBox="0 0 200 200">
          <circle cx="100" cy="100" r="80" fill="none" stroke="#4a9b8e" strokeWidth="0.5" />
          <circle cx="100" cy="100" r="60" fill="none" stroke="#4a9b8e" strokeWidth="0.5" />
          <circle cx="100" cy="100" r="40" fill="none" stroke="#4a9b8e" strokeWidth="0.5" />
          <circle cx="100" cy="100" r="20" fill="none" stroke="#4a9b8e" strokeWidth="0.5" />
          {Array.from({ length: 12 }).map((_, i) => (
            <line
              key={i}
              x1="100"
              y1="100"
              x2={100 + 80 * Math.cos((i * Math.PI) / 6)}
              y2={100 + 80 * Math.sin((i * Math.PI) / 6)}
              stroke="#4a9b8e"
              strokeWidth="0.5"
            />
          ))}
        </svg>
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <span className={`inline-block px-6 py-2 bg-[#4a9b8e]/10 border border-[#4a9b8e]/20 text-[#4a9b8e] sans text-xs tracking-[0.3em] uppercase mb-6 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            Our Philosophy
          </span>
          
          <h2 className={`serif text-5xl md:text-7xl font-light text-[#1a2332] mb-8 transition-all duration-1000 delay-100 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            About Divine Bliss Yoga
          </h2>
        </div>
        
        <div className={`space-y-8 text-lg md:text-xl text-[#6b7280] leading-relaxed transition-all duration-1000 delay-200 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <p className="text-center max-w-4xl mx-auto">
            At <span className="text-[#4a9b8e] font-semibold">Divine Bliss Yoga</span>, we believe that true transformation begins from within. 
            Our practice is rooted in ancient wisdom, blending traditional yoga philosophy with modern wellness approaches to create a holistic experience.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8 mt-16">
            <div className="text-center p-8 bg-white rounded-lg shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
              <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-[#4a9b8e] to-[#d4a574] rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="serif text-2xl text-[#1a2332] mb-3">Inner Peace</h3>
              <p className="text-[#6b7280] text-base">Discover tranquility through mindful practice and meditation</p>
            </div>

            <div className="text-center p-8 bg-white rounded-lg shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
              <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-[#d4a574] to-[#4a9b8e] rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="serif text-2xl text-[#1a2332] mb-3">Discipline</h3>
              <p className="text-[#6b7280] text-base">Build consistency and strength through dedicated practice</p>
            </div>

            <div className="text-center p-8 bg-white rounded-lg shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
              <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-[#4a9b8e] to-[#d4a574] rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="serif text-2xl text-[#1a2332] mb-3">Holistic Wellness</h3>
              <p className="text-[#6b7280] text-base">Nurture body, mind, and spirit in perfect harmony</p>
            </div>
          </div>
          
          <div className="text-center mt-16 p-10 bg-gradient-to-br from-[#2d3e50] to-[#1a2332] rounded-lg relative overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#4a9b8e] rounded-full blur-3xl"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#d4a574] rounded-full blur-3xl"></div>
            </div>
            <p className="text-white/90 font-medium text-2xl md:text-3xl serif italic relative z-10 leading-relaxed">
              "The body is your temple. Keep it pure and clean for the soul to reside in."
            </p>
            <p className="text-[#d4a574] mt-4 sans text-sm tracking-[0.3em] relative z-10">— B.K.S. IYENGAR</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
