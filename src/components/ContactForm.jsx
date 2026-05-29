import { useState, useEffect } from 'react'
import './CreateEvent.css'

const EVENT_TYPES = [
  'Wedding',
  'Bar / Bat Mitzvah',
  'Corporate Event',
  'Birthday / Celebration',
  'Concert / Performance',
  'Other',
]

const SERVICES = [
  'Sound Design',
  'Lighting Design',
  'Scenic Design',
  'Stage Management',
  'Live Streaming',
  'Drone Show',
  'Full Production',
]

const EMPTY_FORM = {
  name: '',
  email: '',
  phone: '',
  eventType: '',
  eventDate: '',
  guestCount: '',
  venue: '',
  services: [],
  budget: '',
  details: '',
}

export default function ContactForm({ onClose }) {
  const [show, setShow] = useState(false)
  const [form, setForm] = useState(EMPTY_FORM)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    requestAnimationFrame(() => setShow(true))
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  const handleClose = () => {
    setShow(false)
    setTimeout(onClose, 350)
  }

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }))
  }

  const toggleService = (service) => {
    setForm(prev => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter(s => s !== service)
        : [...prev.services, service],
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className={`create-event ${show ? 'create-event--open' : ''}`} onClick={handleClose}>
      <div className="create-event__panel" onClick={e => e.stopPropagation()}>
        <button className="create-event__close-floating" onClick={handleClose} aria-label="Close">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </button>

        {submitted ? (
          <div className="create-event__success">
            <div className="create-event__success-icon">
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                <circle cx="24" cy="24" r="22" stroke="var(--success)" strokeWidth="2"/>
                <path d="M15 24l6 6 12-12" stroke="var(--success)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h2 className="create-event__success-title">Submitted</h2>
            <p className="create-event__success-text">
              Thank you for your interest. We will contact you shortly to discuss
              your event and how we can bring it to life.
            </p>
            <button className="create-event__success-btn" onClick={handleClose}>
              Close
            </button>
          </div>
        ) : (
          <>
            <div className="create-event__header">
              <div>
                <h2 className="create-event__title">Tell Us About Your Event</h2>
                <p className="create-event__desc">Fill out the details and we'll get back to you with a custom proposal</p>
              </div>
            </div>

            <form className="create-event__form" onSubmit={handleSubmit}>
              <div className="create-event__row">
                <div className="create-event__field">
                  <label className="create-event__label">Your Name</label>
                  <input
                    className="create-event__input"
                    placeholder="Full name"
                    value={form.name}
                    onChange={e => handleChange('name', e.target.value)}
                    required
                  />
                </div>
                <div className="create-event__field">
                  <label className="create-event__label">Email</label>
                  <input
                    type="email"
                    className="create-event__input"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={e => handleChange('email', e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="create-event__row">
                <div className="create-event__field">
                  <label className="create-event__label">Phone</label>
                  <input
                    type="tel"
                    className="create-event__input"
                    placeholder="(555) 000-0000"
                    value={form.phone}
                    onChange={e => handleChange('phone', e.target.value)}
                  />
                </div>
                <div className="create-event__field">
                  <label className="create-event__label">Event Type</label>
                  <select
                    className="create-event__input create-event__select"
                    value={form.eventType}
                    onChange={e => handleChange('eventType', e.target.value)}
                    required
                  >
                    <option value="" disabled>Select type...</option>
                    {EVENT_TYPES.map(t => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="create-event__row">
                <div className="create-event__field">
                  <label className="create-event__label">Event Date</label>
                  <input
                    type="date"
                    className="create-event__input"
                    value={form.eventDate}
                    onChange={e => handleChange('eventDate', e.target.value)}
                  />
                </div>
                <div className="create-event__field">
                  <label className="create-event__label">Estimated Guests</label>
                  <input
                    type="number"
                    className="create-event__input"
                    placeholder="100"
                    value={form.guestCount}
                    onChange={e => handleChange('guestCount', e.target.value)}
                  />
                </div>
              </div>

              <div className="create-event__field create-event__field--full">
                <label className="create-event__label">Venue / Location</label>
                <input
                  className="create-event__input"
                  placeholder="Venue name or city, if known"
                  value={form.venue}
                  onChange={e => handleChange('venue', e.target.value)}
                />
              </div>

              <div className="create-event__field create-event__field--full">
                <label className="create-event__label">Services You're Interested In</label>
                <div className="create-event__chips">
                  {SERVICES.map(s => (
                    <button
                      key={s}
                      type="button"
                      className={`create-event__chip ${form.services.includes(s) ? 'create-event__chip--active' : ''}`}
                      onClick={() => toggleService(s)}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div className="create-event__field create-event__field--full">
                <label className="create-event__label">Budget Range</label>
                <select
                  className="create-event__input create-event__select"
                  value={form.budget}
                  onChange={e => handleChange('budget', e.target.value)}
                >
                  <option value="" disabled>Select range...</option>
                  <option value="under-5k">Under $5,000</option>
                  <option value="5k-15k">$5,000 — $15,000</option>
                  <option value="15k-30k">$15,000 — $30,000</option>
                  <option value="30k-50k">$30,000 — $50,000</option>
                  <option value="50k+">$50,000+</option>
                  <option value="unsure">Not sure yet</option>
                </select>
              </div>

              <div className="create-event__field create-event__field--full">
                <label className="create-event__label">Tell Us More</label>
                <textarea
                  className="create-event__input create-event__textarea"
                  placeholder="Describe your vision — theme, special moments, anything we should know..."
                  rows={4}
                  value={form.details}
                  onChange={e => handleChange('details', e.target.value)}
                />
              </div>

              <div className="create-event__submit-row">
                <button type="button" className="create-event__cancel" onClick={handleClose}>Cancel</button>
                <button type="submit" className="create-event__submit">
                  Submit Inquiry
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  )
}
