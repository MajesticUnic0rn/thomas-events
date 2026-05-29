import { useState, useEffect } from 'react'
import { CATEGORIES } from '../data/events'
import './CreateEvent.css'

const EMPTY_FORM = {
  title: '',
  subtitle: '',
  category: 'social',
  date: '',
  time: '',
  location: '',
  capacity: '',
  price: '',
  description: '',
  tags: '',
}

export default function CreateEvent({ onClose, onSubmit }) {
  const [show, setShow] = useState(false)
  const [form, setForm] = useState(EMPTY_FORM)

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

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit({
      ...form,
      id: Date.now(),
      capacity: parseInt(form.capacity) || 50,
      price: parseInt(form.price) || 0,
      attending: 0,
      featured: false,
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80',
      tags: form.tags.split(',').map(t => t.trim()).filter(Boolean),
    })
    handleClose()
  }

  const categories = CATEGORIES.filter(c => c.id !== 'all')

  return (
    <div className={`create-event ${show ? 'create-event--open' : ''}`} onClick={handleClose}>
      <div className="create-event__panel" onClick={e => e.stopPropagation()}>
        <div className="create-event__header">
          <div>
            <h2 className="create-event__title">Create Event</h2>
            <p className="create-event__desc">Craft your next unforgettable gathering</p>
          </div>
          <button className="create-event__close" onClick={handleClose} aria-label="Close">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        <form className="create-event__form" onSubmit={handleSubmit}>
          <div className="create-event__field create-event__field--full">
            <label className="create-event__label">Event Name</label>
            <input
              className="create-event__input"
              placeholder="e.g., Midnight Masquerade"
              value={form.title}
              onChange={e => handleChange('title', e.target.value)}
              required
            />
          </div>

          <div className="create-event__field create-event__field--full">
            <label className="create-event__label">Tagline</label>
            <input
              className="create-event__input"
              placeholder="A short, evocative subtitle"
              value={form.subtitle}
              onChange={e => handleChange('subtitle', e.target.value)}
            />
          </div>

          <div className="create-event__row">
            <div className="create-event__field">
              <label className="create-event__label">Category</label>
              <select
                className="create-event__input create-event__select"
                value={form.category}
                onChange={e => handleChange('category', e.target.value)}
              >
                {categories.map(c => (
                  <option key={c.id} value={c.id}>{c.label}</option>
                ))}
              </select>
            </div>

            <div className="create-event__field">
              <label className="create-event__label">Date</label>
              <input
                type="date"
                className="create-event__input"
                value={form.date}
                onChange={e => handleChange('date', e.target.value)}
                required
              />
            </div>

            <div className="create-event__field">
              <label className="create-event__label">Time</label>
              <input
                type="time"
                className="create-event__input"
                value={form.time}
                onChange={e => handleChange('time', e.target.value)}
                required
              />
            </div>
          </div>

          <div className="create-event__field create-event__field--full">
            <label className="create-event__label">Location</label>
            <input
              className="create-event__input"
              placeholder="Venue name, neighborhood"
              value={form.location}
              onChange={e => handleChange('location', e.target.value)}
              required
            />
          </div>

          <div className="create-event__row">
            <div className="create-event__field">
              <label className="create-event__label">Capacity</label>
              <input
                type="number"
                className="create-event__input"
                placeholder="50"
                value={form.capacity}
                onChange={e => handleChange('capacity', e.target.value)}
              />
            </div>
            <div className="create-event__field">
              <label className="create-event__label">Price ($)</label>
              <input
                type="number"
                className="create-event__input"
                placeholder="0"
                value={form.price}
                onChange={e => handleChange('price', e.target.value)}
              />
            </div>
          </div>

          <div className="create-event__field create-event__field--full">
            <label className="create-event__label">Description</label>
            <textarea
              className="create-event__input create-event__textarea"
              placeholder="Tell the story of your event..."
              rows={4}
              value={form.description}
              onChange={e => handleChange('description', e.target.value)}
            />
          </div>

          <div className="create-event__field create-event__field--full">
            <label className="create-event__label">Tags</label>
            <input
              className="create-event__input"
              placeholder="Comma-separated, e.g., Live Music, Cocktails, Outdoor"
              value={form.tags}
              onChange={e => handleChange('tags', e.target.value)}
            />
          </div>

          <div className="create-event__submit-row">
            <button type="button" className="create-event__cancel" onClick={handleClose}>Cancel</button>
            <button type="submit" className="create-event__submit">
              Publish Event
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
