import { useEffect, useState } from 'react'
import './Hero.css'

export default function Hero({ onExplore }) {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100)
    return () => clearTimeout(t)
  }, [])

  return (
    <section className={`hero ${loaded ? 'hero--loaded' : ''}`}>
      <div className="hero__grain" />
      <div className="hero__glow" />

      <div className="hero__content">
        <div className="hero__overline">
          <span className="hero__dot" />
          <span>Theatrical Production for Live Events</span>
        </div>

        <h1 className="hero__title">
          <span className="hero__title-line">Your Event,</span>
          <span className="hero__title-line hero__title-line--accent">Produced</span>
          <span className="hero__title-line">Like a Stage Show</span>
        </h1>

        <p className="hero__subtitle">
          Cutting-edge sound, lighting, scenic design, stage management, and
          live streaming — theatrical professionals bringing production quality
          you didn't know was possible to your wedding, bar mitzvah, or celebration.
        </p>

        <div className="hero__actions">
          <button className="hero__cta" onClick={onExplore}>
            See Our Work
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M4 9h10M10 5l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <div className="hero__stat">
            <span className="hero__stat-number">CCM</span>
            <span className="hero__stat-label">Conservatory Trained</span>
          </div>
        </div>
      </div>

      <div className="hero__visual">
        <div className="hero__card hero__card--1">
          <div className="hero__card-date">Sound</div>
          <div className="hero__card-title">Concert-Grade Audio</div>
        </div>
        <div className="hero__card hero__card--2">
          <div className="hero__card-date">Lighting</div>
          <div className="hero__card-title">Theatrical Design</div>
        </div>
        <div className="hero__card hero__card--3">
          <div className="hero__card-date">Automation</div>
          <div className="hero__card-title">TAIT Navigator</div>
        </div>
      </div>

      <div className="hero__scroll-hint">
        <div className="hero__scroll-line" />
        <span>Scroll</span>
      </div>
    </section>
  )
}
