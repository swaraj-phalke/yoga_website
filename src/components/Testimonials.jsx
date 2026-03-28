import { useEffect, useRef, useState } from 'react'

const testimonials = [
  {
    name: 'Priya Sharma',
    text: 'Divine Bliss Yoga transformed my life completely. I found peace I never knew existed within me. The stress just melted away after each session.',
    role: 'Software Engineer',
    rating: 5,
  },
  {
    name: 'Rahul Mehta',
    text: 'Lost 15 kgs in 4 months! But more importantly, I gained flexibility, strength, and a positive mindset that changed everything.',
    role: 'Business Owner',
    rating: 5,
  },
  {
    name: 'Anjali Desai',
    text: 'The instructor is incredible. Her guidance helped me overcome chronic back pain and discover inner strength I didn\'t know I had.',
    role: 'Teacher',
    rating: 5,
  },
]

const Testimonials = () => {
  const [visibleCards, setVisibleCards] = useState([])
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          testimonials.forEach((_, index) => {
            setTimeout(() => {
              setVisibleCards((prev) => [...prev, index])
            }, index * 200)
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
    <section id="testimonials" ref={sectionRef} className="py-32 px-6 bg-gradient-to-b from-[#f4f1ea] to-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <span className="inline-block px-6 py-2 bg-[#4a9b8e]/10 border border-[#4a9b8e]/20 text-[#4a9b8e] sans text-xs tracking-[0.3em] uppercase mb-6">
            Success Stories
          </span>
          <h2 className="serif text-5xl md:text-7xl font-light text-[#1a2332] mb-6">
            Transformations
          </h2>
          <p className="sans text-xl text-[#6b7280] font-light">
            Real stories from our community members
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`group relative p-10 bg-white rounded-xl shadow-lg transition-all duration-1000 hover:shadow-2xl hover:-translate-y-2 ${
                visibleCards.includes(index) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              {/* Top accent */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#4a9b8e] to-[#d4a574] rounded-t-xl" />
              
              {/* Quote icon */}
              <div className="mb-6">
                <svg className="w-12 h-12 text-[#4a9b8e] opacity-30" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z" />
                </svg>
              </div>
              
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-[#d4a574]" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              
              <p className="text-lg text-[#1a2332] leading-relaxed mb-6 italic">
                "{testimonial.text}"
              </p>
              
              <div className="border-t-2 border-[#e8e4dc] pt-6">
                <p className="font-semibold text-[#1a2332] text-lg">{testimonial.name}</p>
                <p className="sans text-sm text-[#6b7280] mt-1">{testimonial.role}</p>
              </div>

              {/* Hover effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#4a9b8e]/0 to-[#d4a574]/0 group-hover:from-[#4a9b8e]/5 group-hover:to-[#d4a574]/5 transition-all duration-700 rounded-xl pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
