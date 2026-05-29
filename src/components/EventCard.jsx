import { useScrollReveal } from '../hooks/useScrollReveal'
import { formatDate, formatTime, getDaysUntil } from '../data/events'
import './EventCard.css'

export default function EventCard({ event, index, onSelect, featured }) {
  const [ref, isVisible] = useScrollReveal(0.1)
  const progress = Math.round((event.attending / event.capacity) * 100)
  const almostFull = progress > 85

  return (
    <article
      ref={ref}
      className={`event-card ${featured ? 'event-card--featured' : ''} ${isVisible ? 'event-card--visible' : ''}`}
      style={{ animationDelay: `${index * 0.08}s` }}
      onClick={() => onSelect(event)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onSelect(event)}
    >
      <div className="event-card__image-wrap">
        <img
          src={event.image}
          alt={event.title}
          className="event-card__image"
          loading="lazy"
        />
        <div className="event-card__image-overlay" />
        <div className="event-card__category">{event.category}</div>
        <div className="event-card__countdown">{getDaysUntil(event.date)}</div>
      </div>

      <div className="event-card__body">
        <div className="event-card__meta">
          <span>{formatDate(event.date)}</span>
          <span className="event-card__meta-dot" />
          <span>{formatTime(event.time)}</span>
        </div>

        <h3 className="event-card__title">{event.title}</h3>
        <p className="event-card__subtitle">{event.subtitle}</p>

        <div className="event-card__location">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M7 7.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" stroke="currentColor" strokeWidth="1.2"/>
            <path d="M7 13S2 8.5 2 5.5a5 5 0 0110 0C12 8.5 7 13 7 13z" stroke="currentColor" strokeWidth="1.2"/>
          </svg>
          <span>{event.location}</span>
        </div>

        <div className="event-card__footer">
          <div className="event-card__capacity">
            <div className="event-card__progress-bar">
              <div
                className={`event-card__progress-fill ${almostFull ? 'event-card__progress-fill--hot' : ''}`}
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="event-card__spots">
              {almostFull ? 'Almost full' : `${event.capacity - event.attending} spots left`}
            </span>
          </div>

          <div className="event-card__price">
            ${event.price}
          </div>
        </div>

        {featured && event.tags && (
          <div className="event-card__tags">
            {event.tags.map(tag => (
              <span key={tag} className="event-card__tag">{tag}</span>
            ))}
          </div>
        )}
      </div>
    </article>
  )
}
