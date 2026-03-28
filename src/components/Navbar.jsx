import { useState, useEffect } from 'react'

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMobileMenuOpen(false)
  }

  // Dynamic text color
  const linkColor = scrolled ? 'text-[#1f2937] hover:text-[#4a9b8e]' : 'text-white/90 hover:text-[#d4a574]'

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-white/98 backdrop-blur-lg shadow-xl py-4' : 'bg-gradient-to-b from-[#1a2332]/80 to-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className={`serif text-2xl font-light transition-colors ${scrolled ? 'text-[#1a2332] hover:text-[#4a9b8e]' : 'text-white hover:text-[#d4a574]'}`}
        >
          Divine Bliss Yoga
        </button>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-10">
          <button onClick={() => scrollToSection('about')} className={`sans text-xs tracking-[0.2em] transition-colors ${linkColor}`}>
            ABOUT
          </button>
          <button onClick={() => scrollToSection('benefits')} className={`sans text-xs tracking-[0.2em] transition-colors ${linkColor}`}>
            BENEFITS
          </button>
          <button onClick={() => scrollToSection('pricing')} className={`sans text-xs tracking-[0.2em] transition-colors ${linkColor}`}>
            CLASSES
          </button>
          <button onClick={() => scrollToSection('gallery')} className={`sans text-xs tracking-[0.2em] transition-colors ${linkColor}`}>
            GALLERY
          </button>
          <button onClick={() => scrollToSection('testimonials')} className={`sans text-xs tracking-[0.2em] transition-colors ${linkColor}`}>
            REVIEWS
          </button>
          <button 
            onClick={() => scrollToSection('pricing')}
            className="px-7 py-2.5 bg-[#4a9b8e] text-white sans text-xs tracking-[0.2em] hover:bg-[#d4a574] transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            BOOK NOW
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className={`mx-2 md:hidden transition-colors ${scrolled ? 'text-[#1a2332]' : 'text-white'}`}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {mobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-[#e8e4dc] mt-4">
          <div className="flex flex-col gap-4 p-6">
            <button onClick={() => scrollToSection('about')} className="sans text-sm tracking-wider text-[#1f2937] text-left">ABOUT</button>
            <button onClick={() => scrollToSection('benefits')} className="sans text-sm tracking-wider text-[#1f2937] text-left">BENEFITS</button>
            <button onClick={() => scrollToSection('pricing')} className="sans text-sm tracking-wider text-[#1f2937] text-left">CLASSES</button>
            <button onClick={() => scrollToSection('gallery')} className="sans text-sm tracking-wider text-[#1f2937] text-left">GALLERY</button>
            <button onClick={() => scrollToSection('testimonials')} className="sans text-sm tracking-wider text-[#1f2937] text-left">REVIEWS</button>
            <button onClick={() => scrollToSection('pricing')} className="px-6 py-2 bg-[#4a9b8e] text-white sans text-xs tracking-widest">BOOK NOW</button>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar
