import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext.jsx'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/skills', label: 'Skills' },
  { to: '/services', label: 'Services' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const { dark, toggle } = useTheme()
  const { pathname } = useLocation()
  // Tie the drawer to the route it was opened on, so navigating closes it
  // without an effect that mirrors state.
  const [openFor, setOpenFor] = useState(null)
  const open = openFor === pathname
  const setOpen = (value) => setOpenFor(value ? pathname : null)

  return (
    <nav>
      <div className="nav fade-in-section is-visible">
        <div className="header">
          <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
            <h1>
              Solomon <span>Digital</span>
            </h1>
          </Link>
        </div>

        <button
          type="button"
          className={`nav-toggle${open ? ' is-open' : ''}`}
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div className={`nav-link${open ? ' open' : ''}`}>
          <ul>
            {links.map(({ to, label }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  className={({ isActive }) => (isActive ? 'active' : '')}
                  end={to === '/'}
                  onClick={() => setOpen(false)}
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
          <Link to="/contact" className="nav-drawer-cta" onClick={() => setOpen(false)}>
            Let&apos;s Chat <i className="fa-solid fa-comments"></i>
          </Link>
        </div>

        <div className="nav-actions">
          <button
            id="theme-toggle-btn"
            className="theme-toggle-btn"
            title="Toggle Light/Dark Theme"
            onClick={toggle}
          >
            <i className={dark ? 'fa-solid fa-sun' : 'fa-solid fa-moon'}></i>
          </button>
          <div className="chat_button fade-in-section is-visible">
            <button id="get-in-touch">
              <Link to="/contact">
                Let&apos;s Chat <i className="fa-solid fa-comments"></i>
              </Link>
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}
