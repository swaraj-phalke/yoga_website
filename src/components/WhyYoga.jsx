import { useEffect, useRef, useState } from 'react'

const reasons = [
  {
    number: '01',
    title: 'Physical Health',
    description: 'Strengthen your body, improve flexibility, and enhance cardiovascular health through mindful movement and breath work.',
    benefits: ['Increased flexibility', 'Better posture', 'Stronger muscles', 'Improved balance'],
    icon: '💪',
  },
  {
    number: '02',
    title: 'Mental Clarity',
    description: 'Clear your mind, reduce anxiety, and improve focus through meditation and breathing techniques that calm the nervous system.',
    benefits: ['Reduced stress', 'Better focus', 'Mental peace', 'Emotional balance'],
    icon: '🧠',
  },
  {
    number: '03',
    title: 'Spiritual Growth',
    description: 'Connect with your inner self, discover your purpose, and experience a deeper sense of meaning and fulfillment in life.',
    benefits: ['Self-awareness', 'Inner peace', 'Life purpose', 'Mindfulness'],
    icon: '✨',
  },
  {
    number: '04',
    title: 'Holistic Wellness',
    description: 'Achieve complete well-being by harmonizing body, mind, and spirit through ancient practices adapted for modern life.',
    benefits: ['Better sleep', 'Increased energy', 'Healthy lifestyle', 'Overall vitality'],
    icon: '🌿',
  },
]

const WhyYoga = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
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
    <section ref={sectionRef} className="relative py-32 px-6 bg-gradient-to-b from-white via-[#f4f1ea] to-white overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-20 right-10 w-64 h-64 border-2 border-[#e8e4dc] rounded-full opacity-30" />
      <div className="absolute bottom-20 left-10 w-96 h-96 border-2 border-[#e8e4dc] rounded-full opacity-20" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <span className="inline-block px-6 py-2 bg-[#4a9b8e]/10 border border-[#4a9b8e]/20 text-[#4a9b8e] sans text-xs tracking-[0.3em] uppercase mb-6">
            The Power of Yoga
          </span>
          <h2 
            className={`serif text-5xl md:text-7xl font-light text-[#1a2332] mb-6 transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            Why Practice Yoga?
          </h2>
          <p 
            className={`sans text-xl text-[#6b7280] font-light max-w-3xl mx-auto transition-all duration-1000 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            Yoga is more than exercise—it's a transformative journey that nurtures every aspect of your being
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {reasons.map((reason, index) => (
            <div
              key={index}
              onMouseEnter={() => setActiveIndex(index)}
              className={`group relative p-10 bg-white border-2 border-[#e8e4dc] rounded-xl transition-all duration-1000 hover:border-[#4a9b8e] hover:shadow-2xl cursor-pointer ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              } ${activeIndex === index ? 'border-[#4a9b8e] shadow-xl' : ''}`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              {/* Icon & Number */}
              <div className="flex items-start justify-between mb-6">
                <div className="text-5xl">{reason.icon}</div>
                <div className="serif text-6xl font-light text-[#e8e4dc] group-hover:text-[#4a9b8e] transition-colors duration-500">
                  {reason.number}
                </div>
              </div>

              {/* Content */}
              <div className="relative z-10">
                <h3 className="serif text-3xl md:text-4xl font-light text-[#1a2332] mb-4 group-hover:text-[#4a9b8e] transition-colors duration-300">
                  {reason.title}
                </h3>
                
                <p className="text-[#6b7280] leading-relaxed mb-6">
                  {reason.description}
                </p>

                {/* Benefits */}
                <div className="grid grid-cols-2 gap-3">
                  {reason.benefits.map((benefit, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-[#4a9b8e] rounded-full" />
                      <span className="sans text-sm text-[#6b7280]">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Hover effect line */}
              <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-[#4a9b8e] via-[#d4a574] to-[#4a9b8e] opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-b-xl" />
            </div>
          ))}
        </div>

        {/* Bottom Quote */}
        <div 
          className={`text-center max-w-4xl mx-auto transition-all duration-1000 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="relative py-16 px-10 bg-gradient-to-br from-[#2d3e50] to-[#1a2332] rounded-2xl overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#4a9b8e] rounded-full blur-3xl"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#d4a574] rounded-full blur-3xl"></div>
            </div>

            {/* Quote marks */}
            <div className="absolute top-6 left-6 text-6xl text-[#4a9b8e] opacity-20 serif">"</div>
            <div className="absolute bottom-6 right-6 text-6xl text-[#4a9b8e] opacity-20 serif">"</div>
            
            <p className="serif text-2xl md:text-4xl font-light text-white leading-relaxed mb-4 relative z-10">
              Yoga is the journey of the self, through the self, to the self
            </p>
            <p className="sans text-sm tracking-[0.3em] text-[#d4a574] relative z-10">
              — THE BHAGAVAD GITA
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default WhyYoga
