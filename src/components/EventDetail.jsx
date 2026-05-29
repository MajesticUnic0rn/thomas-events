import { useEffect, useState } from 'react'
import { formatDate, formatTime, getDaysUntil } from '../data/events'
import './EventDetail.css'

export default function EventDetail({ event, onClose, onRsvp, isAttending }) {
  const [show, setShow] = useState(false)
  const progress = Math.round((event.attending / event.capacity) * 100)

  useEffect(() => {
    requestAnimationFrame(() => setShow(true))
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  const handleClose = () => {
    setShow(false)
    setTimeout(onClose, 350)
  }

  return (
    <div className={`event-detail ${show ? 'event-detail--open' : ''}`} onClick={handleClose}>
      <div className="event-detail__panel" onClick={e => e.stopPropagation()}>
        <button className="event-detail__close" onClick={handleClose} aria-label="Close">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </button>

        <div className="event-detail__hero">
          <img src={event.image} alt={event.title} className="event-detail__image" />
          <div className="event-detail__hero-overlay" />
          <div className="event-detail__hero-content">
            <span className="event-detail__category">{event.category}</span>
            <h2 className="event-detail__title">{event.title}</h2>
            <p className="event-detail__subtitle-text">{event.subtitle}</p>
          </div>
        </div>

        <div className="event-detail__content">
          <div className="event-detail__info-grid">
            <div className="event-detail__info-item">
              <span className="event-detail__info-label">Date</span>
              <span className="event-detail__info-value">{formatDate(event.date)}</span>
              <span className="event-detail__info-sub">{getDaysUntil(event.date)}</span>
            </div>
            <div className="event-detail__info-item">
              <span className="event-detail__info-label">Time</span>
              <span className="event-detail__info-value">{formatTime(event.time)}</span>
            </div>
            <div className="event-detail__info-item">
              <span className="event-detail__info-label">Location</span>
              <span className="event-detail__info-value">{event.location}</span>
            </div>
            <div className="event-detail__info-item">
              <span className="event-detail__info-label">Price</span>
              <span className="event-detail__info-value">${event.price}</span>
              <span className="event-detail__info-sub">per person</span>
            </div>
          </div>

          <div className="event-detail__section">
            <h3 className="event-detail__section-title">About</h3>
            <p className="event-detail__description">{event.description}</p>
          </div>

          {event.tags && (
            <div className="event-detail__section">
              <h3 className="event-detail__section-title">Details</h3>
              <div className="event-detail__tags">
                {event.tags.map(tag => (
                  <span key={tag} className="event-detail__tag">{tag}</span>
                ))}
              </div>
            </div>
          )}

          <div className="event-detail__section">
            <h3 className="event-detail__section-title">Capacity</h3>
            <div className="event-detail__capacity">
              <div className="event-detail__capacity-bar">
                <div className="event-detail__capacity-fill" style={{ width: `${progress}%` }} />
              </div>
              <div className="event-detail__capacity-info">
                <span>{event.attending} attending</span>
                <span>{event.capacity - event.attending} spots remaining</span>
              </div>
            </div>
          </div>

          <div className="event-detail__actions">
            <button
              className={`event-detail__rsvp ${isAttending ? 'event-detail__rsvp--attending' : ''}`}
              onClick={() => onRsvp(event.id)}
            >
              {isAttending ? (
                <>
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <path d="M4 9l3 3 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  Attending
                </>
              ) : (
                <>RSVP — ${event.price}</>
              )}
            </button>
            <button className="event-detail__share">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M6 9.5l4-3M6 6.5l4 3M12 4a2 2 0 11-4 0 2 2 0 014 0zM6 8a2 2 0 11-4 0 2 2 0 014 0zM12 12a2 2 0 11-4 0 2 2 0 014 0z" stroke="currentColor" strokeWidth="1.2"/>
              </svg>
              Share
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
