import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <h2>
            Solomon <span>Digital</span>
          </h2>
          <p className="footer-tagline">
            Ideas Engineered. Experiences Delivered.
          </p>
          <p>
            Creating responsive, user-friendly websites and modern digital
            experiences.
          </p>
        </div>
        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/about">About</Link>
            </li>
            <li>
              <Link to="/skills">Skills</Link>
            </li>
            <li>
              <Link to="/services">Services</Link>
            </li>
            <li>
              <Link to="/portfolio">Portfolio</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
          </ul>
        </div>
        <div className="footer-social">
          <h4>Connect With Me</h4>
          <div className="social-icons">
            <a
              href="https://www.instagram.com/solomon_digital1?lqvp=OTRkM2ozbnlkdWEw"
              target="_blank"
              rel="noreferrer"
            >
              <i className="fa-brands fa-instagram"></i>
            </a>
            <a
              href="https://www.facebook.com/share/1AGXo5xMv6/"
              target="_blank"
              rel="noreferrer"
            >
              <i className="fa-brands fa-facebook"></i>
            </a>
            <a
              href="https://wa.me/2348165164319?text=Hi%20Solomon%20Digital"
              target="_blank"
              rel="noreferrer"
            >
              <i className="fa-brands fa-whatsapp"></i>
            </a>
            <a
              href="https://www.linkedin.com/in/towolawi-solomon-9096bb362"
              target="_blank"
              rel="noreferrer"
            >
              <i className="fa-brands fa-linkedin"></i>
            </a>
            <a
              href="https://www.tiktok.com/@solomon_digital"
              target="_blank"
              rel="noreferrer"
            >
              <i className="fa-brands fa-tiktok"></i>
            </a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>
          &copy; 2026 Solomon Digital (Solomon Towolawi). All Rights Reserved.
        </p>
      </div>
    </footer>
  )
}
