import { useState, useEffect, useRef } from 'react'

const faqs = [
  {
    question: 'Do I need prior yoga experience?',
    answer: 'Not at all! Our classes welcome all levels, from complete beginners to advanced practitioners. We provide modifications for every pose and our instructors ensure everyone feels comfortable and supported.',
  },
  {
    question: 'What should I bring to class?',
    answer: 'Just bring comfortable clothing and an open mind. We provide yoga mats, props, blocks, straps, and all necessary equipment. For online classes, you\'ll need a yoga mat and a quiet space.',
  },
  {
    question: 'Can I try a class before committing?',
    answer: 'Yes! We offer a free trial class so you can experience our teaching style and studio atmosphere before joining. Book your trial through our booking form.',
  },
  {
    question: 'What is the difference between online and offline classes?',
    answer: 'Offline classes are in-person at our studio with direct hands-on guidance. Online classes are live-streamed with real-time interaction, personalized attention, and the convenience of practicing from home.',
  },
  {
    question: 'Are there any age restrictions?',
    answer: 'We offer specialized batches for different age groups including kids (8+), adults, prenatal, and senior citizens (60+). Everyone is welcome to find their perfect class!',
  },
]

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null)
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
    <section ref={sectionRef} className="py-32 px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block px-6 py-2 bg-[#4a9b8e]/10 border border-[#4a9b8e]/20 text-[#4a9b8e] sans text-xs tracking-[0.3em] uppercase mb-6">
            Got Questions?
          </span>
          <h2 className={`serif text-5xl md:text-7xl font-light text-[#1a2332] mb-6 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            Common Questions
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`bg-[#f4f1ea] border-2 border-transparent hover:border-[#4a9b8e] overflow-hidden transition-all duration-1000 rounded-xl ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              } ${openIndex === index ? 'border-[#4a9b8e] shadow-lg' : ''}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-white/50 transition-colors"
              >
                <span className="serif text-xl md:text-2xl text-[#1a2332] pr-4 font-medium">
                  {faq.question}
                </span>
                <div className={`flex-shrink-0 w-10 h-10 rounded-full bg-[#4a9b8e] flex items-center justify-center transition-transform duration-300 ${
                  openIndex === index ? 'rotate-180' : ''
                }`}>
                  <svg
                    className="w-6 h-6 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </button>
              
              <div
                className={`overflow-hidden transition-all duration-500 ${
                  openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="px-8 pb-6 text-[#6b7280] leading-relaxed text-lg">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQ
