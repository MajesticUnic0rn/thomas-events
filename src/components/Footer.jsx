import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <span className="footer__logo">Thomas<span>Event</span></span>
          <p className="footer__tagline">Curating moments worth gathering for.</p>
        </div>

        <div className="footer__links">
          <div className="footer__col">
            <h4 className="footer__col-title">Platform</h4>
            <a href="#events" className="footer__link">Browse Events</a>
            <a href="#" className="footer__link">Create Event</a>
            <a href="#" className="footer__link">Calendar</a>
          </div>
          <div className="footer__col">
            <h4 className="footer__col-title">Company</h4>
            <a href="#" className="footer__link">About</a>
            <a href="#" className="footer__link">Careers</a>
            <a href="#" className="footer__link">Contact</a>
          </div>
        </div>

        <div className="footer__bottom">
          <span>&copy; 2026 Thomas Event. All rights reserved.</span>
          <div className="footer__bottom-links">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
