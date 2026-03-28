import { useEffect, useRef, useState } from 'react'

const Instructor = () => {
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
    <section ref={sectionRef} className="relative py-32 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div
            className={`relative transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
              }`}
          >
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
              {/* Placeholder for instructor photo */}
              <div className="w-full h-full bg-gradient-to-br from-[#e8e4dc] to-[#d4cfc4] flex items-center justify-center">
                <div className="text-center p-8">
                  {/* <div className="w-48 h-48 mx-auto rounded-full bg-gradient-to-br from-[#4a9b8e] to-[#d4a574] opacity-20 mb-4" />
                  <p className="text-[#6b7280] sans text-sm">Instructor Photo</p> */}
                </div>
                <img src="https://images.unsplash.com/photo-1667890786022-83bca6c4f4c2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8eW9nYSUyMGluc3RydWN0b3J8ZW58MHwxfDB8fHww" alt="" />
              </div>

              {/* Decorative frame */}
              <div className="absolute -bottom-6 -right-6 w-full h-full border-4 border-[#4a-10 rounded-2xl" />
            </div>

            {/* Floating badge */}
            <div className="absolute -top-6 -left-6 bg-gradient-to-br from-[#4a9b8e] to-[#2d3e50] text-white p-6 rounded-xl shadow-2xl">
              <div className="text-center">
                <div className="text-4xl font-bold serif"></div>
                <div className="text-xs tracking-wider sans mt-1">3+ Years Experience</div>
              </div>
            </div>
          </div>

          {/* Text */}
          <div
            className={`transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
              }`}
          >
            <span className="inline-block px-6 py-2 bg-[#4a9b8e]/10 border border-[#4a9b8e]/20 text-[#4a9b8e] sans text-xs tracking-[0.3em] uppercase mb-6">
              Meet Your Guide
            </span>
            
            <h2 className="serif text-5xl md:text-6xl font-light text-[#1a2332] mb-4">
             Yoga Instructor 
            </h2>
            
            <p className="text-xl text-[#4a9b8e] mb-8 font-medium">
              Certified Yoga Instructor & Wellness Coach
            </p>

            <div className="space-y-6 text-lg text-[#6b7280] leading-relaxed">
              <p>
                With over a decade of dedicated practice and teaching, Instructor brings a unique blend of
                traditional yoga wisdom and contemporary wellness techniques to every session.
              </p>

              <p>
                Her approach is gentle yet transformative, focusing on individual needs while fostering
                a supportive community atmosphere. Instructor believes that yoga is not just a practice,
                but a way of life that nurtures body, mind, and spirit.
              </p>

              {/* Certifications */}
              <div className="grid grid-cols-2 gap-4 mt-8">
                <div className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-[#4a9b8e] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <p className="font-semibold text-[#1a2332]">Hatha Yoga</p>
                    <p className="text-sm text-[#6b7280]">Certified</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-[#4a9b8e] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <p className="font-semibold text-[#1a2332]">Vinyasa Flow</p>
                    <p className="text-sm text-[#6b7280]">Certified</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-[#4a9b8e] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <p className="font-semibold text-[#1a2332]">Prenatal Yoga</p>
                    <p className="text-sm text-[#6b7280]">Specialized</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-[#4a9b8e] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <p className="font-semibold text-[#1a2332]">Meditation</p>
                    <p className="text-sm text-[#6b7280]">Expert</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Instructor
