import { useScrollReveal } from '../hooks/useScrollReveal'
import thomasPhoto from '../assets/thomas.jpeg'
import './FounderCard.css'

const CREDENTIALS = [
  { label: 'TAIT Navigator', desc: 'Automation Programming' },
  { label: 'GrandMA2', desc: 'Lighting Integration' },
  { label: 'PosiStageNet', desc: 'Real-Time Tracking' },
  { label: 'Drone Shows', desc: 'Indoor Light Choreography' },
]

const PRODUCTIONS = [
  'Musicals',
  'Concerts',
  'Special Projects',
  'Live Events',
]

export default function FounderCard() {
  const [ref, isVisible] = useScrollReveal(0.15)

  return (
    <section className="founder" id="founder" ref={ref}>
      <div className={`founder__container ${isVisible ? 'founder__container--visible' : ''}`}>
        <div className="founder__label">
          <span className="founder__label-line" />
          <span>The Mind Behind the Curtain</span>
          <span className="founder__label-line" />
        </div>

        <div className="founder__card">
          <div className="founder__card-accent" />

          <div className="founder__portrait">
            <div className="founder__portrait-frame">
              <img src={thomasPhoto} alt="Thomas Iodice" className="founder__portrait-img" />
              <div className="founder__portrait-ring" />
            </div>
            <div className="founder__portrait-glow" />
          </div>

          <div className="founder__info">
            <div className="founder__name-block">
              <h3 className="founder__name">Thomas Iodice</h3>
              <p className="founder__role">Founder & Technical Director</p>
            </div>

            <p className="founder__bio">
              Trained at the University of Cincinnati's College-Conservatory of Music
              — one of the nation's premier performing arts conservatories — Thomas
              brings the same automation technology and production methodology used on
              <span className="founder__bio-highlight"> Taylor Swift tours, Cirque du Soleil,
              and the Olympic Games</span> to your most important celebrations.
            </p>

            <p className="founder__bio founder__bio--secondary">
              From programming 15-axis flying systems and real-time performer tracking
              to designing indoor drone light shows, Thomas bridges automation, lighting,
              scenic design, and software engineering to create experiences that feel
              impossible.
            </p>

            <div className="founder__credentials">
              {CREDENTIALS.map(cred => (
                <div key={cred.label} className="founder__cred">
                  <span className="founder__cred-label">{cred.label}</span>
                  <span className="founder__cred-desc">{cred.desc}</span>
                </div>
              ))}
            </div>

            <div className="founder__productions">
              <span className="founder__productions-label">Disciplines</span>
              <div className="founder__productions-list">
                {PRODUCTIONS.map(p => (
                  <span key={p} className="founder__production-tag">{p}</span>
                ))}
              </div>
            </div>

            <div className="founder__education">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M8 1L1 5l7 4 7-4-7-4zM3 7v4l5 3 5-3V7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <div>
                <span className="founder__edu-school">University of Cincinnati — CCM</span>
                <span className="founder__edu-program">College-Conservatory of Music</span>
              </div>
            </div>
          </div>
        </div>

        <p className="founder__philosophy">
          "For the most important events in your life, you shouldn't worry whether a
          vendor will meet your expectations. Every detail is curated to work perfectly
          together — the same standard we hold on a Broadway stage."
        </p>
      </div>
    </section>
  )
}
