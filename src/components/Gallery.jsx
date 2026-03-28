import { useEffect, useRef, useState } from 'react'

const galleryImages = [
  { id: 1, category: 'Studio', image: 'https://images.unsplash.com/photo-1651077837628-52b3247550ae?w=500&auto=format&fit=crop&q=60' },
  { id: 2, category: 'Practice', image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=500&auto=format&fit=crop&q=60' },
  { id: 3, category: 'Meditation', image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=500&auto=format&fit=crop&q=60' },
  { id: 4, category: 'Community', image: 'https://images.unsplash.com/photo-1758274525134-4b1e9cc67dbb?w=500&auto=format&fit=crop&q=60' },
  { id: 5, category: 'Nature', image: 'https://images.unsplash.com/photo-1524863479829-916d8e77f114?w=500&auto=format&fit=crop&q=60' },
  { id: 6, category: 'Wellness', image: 'https://images.unsplash.com/photo-1611077094612-943a95a2708b?w=500&auto=format&fit=crop&q=60' },
]

const Gallery = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [hoveredIndex, setHoveredIndex] = useState(null)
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
    <section id="gallery" ref={sectionRef} className="py-32 px-6 bg-gradient-to-b from-white to-[#f4f1ea]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <span className="inline-block px-6 py-2 bg-[#4a9b8e]/10 border border-[#4a9b8e]/20 text-[#4a9b8e] sans text-xs tracking-[0.3em] uppercase mb-6">
            Our Space
          </span>
          <h2 className={`serif text-5xl md:text-7xl font-light text-[#1a2332] mb-6 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            Studio Gallery
          </h2>
          <p className="sans text-xl text-[#6b7280] font-light">
            A sanctuary for transformation and growth
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <div
              key={image.id}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className={`group relative aspect-square overflow-hidden rounded-xl cursor-pointer transition-all duration-1000 ${
                isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Image */}
              <img 
                src={image.image} 
                alt={image.category}
                className={`w-full h-full object-cover transition-transform duration-700 ${
                  hoveredIndex === index ? 'scale-110' : 'scale-100'
                }`}
              />
              
              {/* Overlay */}
              <div className={`absolute inset-0 bg-gradient-to-br from-[#1a2332]/80 to-[#4a9b8e]/60 transition-opacity duration-500 ${
                hoveredIndex === index ? 'opacity-100' : 'opacity-0'
              }`} />
              
              {/* Text */}
              <div className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ${
                hoveredIndex === index ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}>
                <div className="text-center">
                  <span className="serif text-3xl text-white block mb-2">{image.category}</span>
                  <div className="w-16 h-0.5 bg-[#d4a574] mx-auto"></div>
                </div>
              </div>

              {/* Border effect */}
              <div className={`absolute inset-0 border-4 border-[#4a9b8e] rounded-xl transition-opacity duration-500 ${
                hoveredIndex === index ? 'opacity-100' : 'opacity-0'
              }`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Gallery
