import { useEffect, useRef, useState } from 'react'

const benefits = [
  {
    title: 'Stress Relief',
    description: 'Release tension and find calm through mindful breathing and meditation practices that soothe your nervous system.',
    icon: (
      <svg className="w-14 h-14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
      </svg>
    ),
  },
  {
    title: 'Flexibility & Strength',
    description: 'Build lean muscle and improve mobility through dynamic asana sequences designed for all fitness levels.',
    icon: (
      <svg className="w-14 h-14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
  },
  {
    title: 'Weight Loss & Detox',
    description: 'Activate your metabolism and cleanse your body naturally with targeted practices and breathing techniques.',
    icon: (
      <svg className="w-14 h-14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
      </svg>
    ),
  },
  {
    title: 'Overall Well-Being',
    description: 'Achieve balance and harmony in all aspects of life through holistic wellness and mindful living practices.',
    icon: (
      <svg className="w-14 h-14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
      </svg>
    ),
  },
]

const Benefits = () => {
  const [visibleCards, setVisibleCards] = useState([])
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          benefits.forEach((_, index) => {
            setTimeout(() => {
              setVisibleCards((prev) => [...prev, index])
            }, index * 150)
          })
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
    <section id="benefits" ref={sectionRef} className="py-32 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <span className="inline-block px-6 py-2 bg-[#4a9b8e]/10 border border-[#4a9b8e]/20 text-[#4a9b8e] sans text-xs tracking-[0.3em] uppercase mb-6">
            What You'll Gain
          </span>
          <h2 className="serif text-5xl md:text-7xl font-light text-[#1a2332] mb-6">
            Program Benefits
          </h2>
          <p className="sans text-xl text-[#6b7280] font-light max-w-3xl mx-auto">
            Transform your life through our holistic approach to wellness
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className={`group relative p-10 bg-gradient-to-br from-[#f4f1ea] to-white border-2 border-[#e8e4dc] rounded-lg transition-all duration-700 hover:shadow-2xl hover:-translate-y-3 hover:border-[#4a9b8e] ${
                visibleCards.includes(index) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              {/* Glow effect on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#4a9b8e]/0 to-[#d4a574]/0 group-hover:from-[#4a9b8e]/5 group-hover:to-[#d4a574]/5 transition-all duration-700 rounded-lg" />
              
              <div className="relative z-10">
                <div className="text-[#4a9b8e] mb-6 transform group-hover:scale-110 group-hover:text-[#d4a574] transition-all duration-500">
                  {benefit.icon}
                </div>
                
                <h3 className="serif text-2xl font-medium text-[#1a2332] mb-4 group-hover:text-[#4a9b8e] transition-colors duration-300">
                  {benefit.title}
                </h3>
                
                <p className="sans text-[#6b7280] leading-relaxed text-sm">
                  {benefit.description}
                </p>
              </div>

              {/* Bottom accent line */}
              <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-[#4a9b8e] via-[#d4a574] to-[#4a9b8e] opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-b-lg" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Benefits
