import { useEffect, useRef, useState } from 'react'

const stats = [
  { number: '500+', label: 'Happy Students', icon: '👥' },
  { number: '10+', label: 'Years Experience', icon: '⭐' },
  { number: '50+', label: 'Classes per Week', icon: '🧘' },
  { number: '98%', label: 'Satisfaction Rate', icon: '💯' },
]

const Stats = () => {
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
    <section ref={sectionRef} className="py-24 px-6 bg-gradient-to-br from-[#2d3e50] via-[#1a2332] to-[#2d3e50] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-[#4a9b8e] rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#d4a574] rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`text-center transition-all duration-1000 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="text-4xl mb-4">{stat.icon}</div>
              <div className="serif text-5xl md:text-6xl font-light text-white mb-3 bg-gradient-to-r from-[#4a9b8e] to-[#d4a574] bg-clip-text text-transparent">
                {stat.number}
              </div>
              <div className="sans text-sm tracking-[0.2em] text-gray-400 uppercase">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Stats
