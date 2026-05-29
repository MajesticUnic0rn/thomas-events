import { useState, useEffect } from 'react'
import './Navbar.css'

export default function Navbar({ onInquire }) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner">
        <a className="navbar__brand" href="#">
          <span className="navbar__logo-mark">T</span>
          <span className="navbar__logo-text">Thomas<span className="navbar__logo-accent">Event</span></span>
        </a>

        <div className="navbar__actions">
          <button className="navbar__create-btn" onClick={onInquire}>
            Get a Quote
          </button>
        </div>
      </div>
    </nav>
  )
}
