import React, { useEffect, useState } from 'react'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header id="main-header" className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 shadow-lg backdrop-blur-sm' : ''}`}>
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
          <a href="#home" className="text-2xl font-bold text-tata-grey">
              Samadhaan<span className="text-ai-red">.</span>
          </a>
          <div className="hidden md:flex space-x-8">
              <a href="#home" className="nav-link text-gray-600 hover:text-ai-red transition-colors">Home</a>
              <a href="#solution" className="nav-link text-gray-600 hover:text-ai-red transition-colors">How It Works</a>
              <a href="#synergy" className="nav-link text-gray-600 hover:text-ai-red transition-colors">Tata Synergy</a>
              <a href="#impact" className="nav-link text-gray-600 hover:text-ai-red transition-colors">Impact</a>
              <a href="#about" className="nav-link text-gray-600 hover:text-ai-red transition-colors">About</a>
          </div>
          <a href="#demo" className="hidden md:block bg-ai-red text-white px-6 py-2 rounded-full font-medium hover:bg-opacity-90 shadow-lg shadow-red-200 transition-all transform hover:scale-105">
              Experience Demo
          </a>
          <button id="mobile-menu-btn" onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden text-tata-grey">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              </svg>
          </button>
      </nav>
      <div id="mobile-menu" className={`${mobileOpen ? '' : 'hidden'} md:hidden bg-white shadow-xl flex flex-col items-center py-4 space-y-4`}>
          <a href="#home" onClick={() => setMobileOpen(false)} className="text-gray-600 hover:text-ai-red transition-colors">Home</a>
          <a href="#solution" onClick={() => setMobileOpen(false)} className="text-gray-600 hover:text-ai-red transition-colors">How It Works</a>
          <a href="#synergy" onClick={() => setMobileOpen(false)} className="text-gray-600 hover:text-ai-red transition-colors">Tata Synergy</a>
          <a href="#impact" onClick={() => setMobileOpen(false)} className="text-gray-600 hover:text-ai-red transition-colors">Impact</a>
          <a href="#about" onClick={() => setMobileOpen(false)} className="w-3/4 text-center bg-ai-red text-white px-6 py-2 rounded-full font-medium">
              Experience Demo
          </a>
      </div>
    </header>
  )
}
