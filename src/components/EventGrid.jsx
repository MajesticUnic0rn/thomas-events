import { useState } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { CATEGORIES } from '../data/events'
import EventCard from './EventCard'
import './EventGrid.css'

export default function EventGrid({ events, onSelectEvent }) {
  const [activeCategory, setActiveCategory] = useState('all')
  const [headerRef, headerVisible] = useScrollReveal(0.2)

  const filtered = activeCategory === 'all'
    ? events
    : events.filter(e => e.category === activeCategory)

  const featured = filtered.filter(e => e.featured)
  const regular = filtered.filter(e => !e.featured)

  return (
    <section className="event-grid" id="events">
      <div className="event-grid__container">
        <div
          ref={headerRef}
          className={`event-grid__header ${headerVisible ? 'event-grid__header--visible' : ''}`}
        >
          <div className="event-grid__header-text">
            <h2 className="event-grid__title">Upcoming Events</h2>
            <p className="event-grid__description">
              {filtered.length} {filtered.length === 1 ? 'event' : 'events'} to discover
            </p>
          </div>

          <div className="event-grid__filters">
            {CATEGORIES.map(cat => (
              <button
                key={cat.id}
                className={`event-grid__filter ${activeCategory === cat.id ? 'event-grid__filter--active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {featured.length > 0 && (
          <div className="event-grid__featured">
            {featured.map((event, i) => (
              <EventCard
                key={event.id}
                event={event}
                index={i}
                onSelect={onSelectEvent}
                featured
              />
            ))}
          </div>
        )}

        <div className="event-grid__regular">
          {regular.map((event, i) => (
            <EventCard
              key={event.id}
              event={event}
              index={i + featured.length}
              onSelect={onSelectEvent}
            />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="event-grid__empty">
            <span className="event-grid__empty-icon">&#x2727;</span>
            <p>No events found in this category.</p>
          </div>
        )}
      </div>
    </section>
  )
}
