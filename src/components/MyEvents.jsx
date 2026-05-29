import { useScrollReveal } from '../hooks/useScrollReveal'
import { formatDate, formatTime } from '../data/events'
import './MyEvents.css'

export default function MyEvents({ events, attending, onSelectEvent, onRsvp }) {
  const [ref, isVisible] = useScrollReveal(0.1)
  const myEvents = events.filter(e => attending.has(e.id))

  return (
    <section className="my-events" ref={ref}>
      <div className={`my-events__container ${isVisible ? 'my-events__container--visible' : ''}`}>
        <div className="my-events__header">
          <h2 className="my-events__title">My Events</h2>
          <p className="my-events__subtitle">
            {myEvents.length === 0
              ? 'You haven\'t RSVP\'d to any events yet'
              : `${myEvents.length} event${myEvents.length === 1 ? '' : 's'} on your schedule`}
          </p>
        </div>

        {myEvents.length === 0 ? (
          <div className="my-events__empty">
            <div className="my-events__empty-icon">
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                <circle cx="24" cy="24" r="20" stroke="var(--border-light)" strokeWidth="1.5" strokeDasharray="4 4"/>
                <path d="M18 24h12M24 18v12" stroke="var(--text-muted)" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </div>
            <p className="my-events__empty-text">
              Browse events and RSVP to start building your schedule.
            </p>
          </div>
        ) : (
          <div className="my-events__list">
            {myEvents.map((event, i) => (
              <div
                key={event.id}
                className="my-events__item"
                style={{ animationDelay: `${i * 0.06}s` }}
              >
                <div className="my-events__item-image" onClick={() => onSelectEvent(event)}>
                  <img src={event.image} alt={event.title} />
                </div>

                <div className="my-events__item-body" onClick={() => onSelectEvent(event)}>
                  <div className="my-events__item-meta">
                    <span>{formatDate(event.date)}</span>
                    <span className="my-events__item-dot" />
                    <span>{formatTime(event.time)}</span>
                  </div>
                  <h3 className="my-events__item-title">{event.title}</h3>
                  <p className="my-events__item-location">{event.location}</p>
                </div>

                <div className="my-events__item-actions">
                  <span className="my-events__item-price">${event.price}</span>
                  <button
                    className="my-events__item-cancel"
                    onClick={() => onRsvp(event.id)}
                  >
                    Cancel RSVP
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
