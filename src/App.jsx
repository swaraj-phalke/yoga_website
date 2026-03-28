import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import WhyYoga from './components/WhyYoga'
import Instructor from './components/Instructor'
import Benefits from './components/Benefits'
import Stats from './components/Stats'
import Pricing from './components/Pricing'
import Gallery from './components/Gallery'
import Testimonials from './components/Testimonials'
import FAQ from './components/FAQ'
import Newsletter from './components/Newsletter'
import CTA from './components/CTA'
import Footer from './components/Footer'
import AdminDashboard from './pages/AdminDashboard'

const App = () => {
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 })
  const [currentPage, setCurrentPage] = useState('home')

  useEffect(() => {
    const handleMouseMove = (e) => {
      setCursorPos({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  // Simple routing based on URL hash
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1)
      setCurrentPage(hash || 'home')
    }
    
    handleHashChange()
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  // Render admin dashboard
  if (currentPage === 'admin') {
    return <AdminDashboard />
  }

  // Render main website
  return (
    <div className="relative">
      {/* Custom cursor trail */}
      <div 
        className="cursor-trail"
        style={{
          left: `${cursorPos.x}px`,
          top: `${cursorPos.y}px`,
        }}
      />
      
      <Navbar />
      <Hero />
      <About />
      <WhyYoga />
      <Instructor />
      <Benefits />
      <Stats />
      <Pricing />
      <Gallery />
      <Testimonials />
      <FAQ />
      <CTA />
      <Newsletter />
      <Footer />
    </div>
  )
}

export default App
