import { useState, useEffect } from 'react'

const Hero = () => {
  const [particles, setParticles] = useState([])

  useEffect(() => {
    const newParticles = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 4,
      tx: (Math.random() - 0.5) * 100,
      ty: -100 - Math.random() * 100,
    }))
    setParticles(newParticles)
  }, [])

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#2d3e50] via-[#1a2332] to-[#2d3e50]">
      {/* Background image */}
      <div className="absolute inset-0">
        <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=1920')] bg-cover bg-center opacity-20" />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a2332]/90 via-[#2d3e50]/80 to-[#4a9b8e]/20"></div>
      </div>

      {/* Floating particles */}
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="particle absolute w-2 h-2 rounded-full bg-[#4a9b8e] opacity-40"
          style={{
            left: `${particle.left}%`,
            top: '80%',
            animationDelay: `${particle.delay}s`,
            '--tx': `${particle.tx}px`,
            '--ty': `${particle.ty}px`,
          }}
        />
      ))}

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-6xl mx-auto">
        <div className="mb-6 fade-in">
          <span className="inline-block px-6 py-2 bg-[#4a9b8e]/20 border border-[#4a9b8e]/40 text-[#4a9b8e] sans text-xs tracking-[0.3em] uppercase">
            Premium Yoga Studio
          </span>
        </div>
        
        <h1 className="serif text-6xl md:text-8xl lg:text-7xl font-light text-white mb-8 fade-in tracking-tight leading-none" style={{ animationDelay: '0.1s' }}>
          Transform Your
          <span className="block text-[#d4a574] mt-2">Inner Self</span>
        </h1>
        
        <p
          className="sans text-lg md:text-xl text-gray-300 mb-12 font-light max-w-3xl mx-auto leading-relaxed fade-in"
          style={{ animationDelay: '0.2s' }}
        >
          Experience holistic wellness through ancient practices and modern techniques. 
          Begin your journey to <span className="text-[#4a9b8e] font-medium">balance</span>, <span className="text-[#4a9b8e] font-medium">strength</span>, and <span className="text-[#4a9b8e] font-medium">inner peace</span>.
        </p>

        <div
          className="flex flex-col sm:flex-row gap-5 justify-center items-center fade-in"
          style={{ animationDelay: '0.4s' }}
        >
          <button
            onClick={() => scrollToSection('pricing')}
            className="group relative px-10 py-4 bg-[#4a9b8e] text-white sans text-sm tracking-[0.2em] overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-[#4a9b8e]/30"
          >
            <span className="relative z-10">EXPLORE CLASSES</span>
            <div className="absolute inset-0 bg-[#d4a574] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
          </button>

          <button
            onClick={() => scrollToSection('pricing')}
            className="group relative px-10 py-4 border-2 border-white/30 text-white sans text-sm tracking-[0.2em] overflow-hidden transition-all duration-500 hover:border-[#4a9b8e]"
          >
            <span className="relative z-10">BOOK FREE TRIAL</span>
            <div className="absolute inset-0 bg-[#4a9b8e]/10 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-3 opacity-60 animate-bounce">
        <span className="sans text-xs tracking-[0.3em] text-gray-400">DISCOVER MORE</span>
        <div className="w-px h-12 bg-gradient-to-b from-[#4a9b8e] to-transparent" />
      </div>
    </section>
  )
}

export default Hero
