import { useState } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { formatTime } from '../data/events'
import './Calendar.css'

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
]

const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export default function Calendar({ events, onSelectEvent }) {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 5, 1))
  const [ref, isVisible] = useScrollReveal(0.1)

  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()
  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1))
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1))

  const getEventsForDay = (day) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
    return events.filter(e => e.date === dateStr)
  }

  const days = []
  for (let i = 0; i < firstDay; i++) {
    days.push(null)
  }
  for (let d = 1; d <= daysInMonth; d++) {
    days.push(d)
  }

  return (
    <section className="calendar" ref={ref}>
      <div className={`calendar__container ${isVisible ? 'calendar__container--visible' : ''}`}>
        <div className="calendar__header">
          <h2 className="calendar__title">Calendar</h2>
          <div className="calendar__nav">
            <button className="calendar__nav-btn" onClick={prevMonth} aria-label="Previous month">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M11 4l-5 5 5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <span className="calendar__month-label">
              {MONTH_NAMES[month]} {year}
            </span>
            <button className="calendar__nav-btn" onClick={nextMonth} aria-label="Next month">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M7 4l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>

        <div className="calendar__grid">
          {DAY_NAMES.map(d => (
            <div key={d} className="calendar__day-name">{d}</div>
          ))}
          {days.map((day, i) => {
            const dayEvents = day ? getEventsForDay(day) : []
            return (
              <div
                key={i}
                className={`calendar__cell ${!day ? 'calendar__cell--empty' : ''} ${dayEvents.length > 0 ? 'calendar__cell--has-events' : ''}`}
              >
                {day && (
                  <>
                    <span className="calendar__day-number">{day}</span>
                    {dayEvents.map(ev => (
                      <button
                        key={ev.id}
                        className="calendar__event-pip"
                        onClick={() => onSelectEvent(ev)}
                        title={ev.title}
                      >
                        <span className="calendar__event-pip-dot" />
                        <span className="calendar__event-pip-title">{ev.title}</span>
                        <span className="calendar__event-pip-time">{formatTime(ev.time)}</span>
                      </button>
                    ))}
                  </>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
