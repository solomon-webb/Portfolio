import { useState } from 'react'
import Modal from '../components/Modal.jsx'
import './portfolio.css'

const projects = [
  {
    id: 'phonenet',
    title: 'PhoneNet – E-commerce Website',
    category: 'websites',
    sub: 'Website',
    image: '/images/phonet.png',
    modalIcon: 'fa-solid fa-mobile-screen',
    overview:
      'PhoneNet is an interactive smartphone e-commerce storefront with real-time product filtering, dynamic cart calculation, responsive product detail pages, and checkout simulation.',
    stack: 'HTML5, CSS3, JavaScript (ES6+), LocalStorage, Sass',
    features: [
      'Dynamic product catalogue with search and filtering',
      'Interactive cart with quantity adjust and removal',
      'Responsive checkout with order summary',
    ],
  },
  {
    id: 'taskflow',
    title: 'TaskFlow – SaaS Landing Page',
    category: 'landing-pages',
    sub: 'Landing Page',
    image: '/images/extra1.jpg',
    modalIcon: 'fa-solid fa-list-check',
    overview:
      'A high-converting SaaS product landing page designed to turn visitors into active users with intuitive feature walkthroughs, pricing tiers, and interactive testimonials.',
    stack: 'HTML5, CSS3 Grid/Flexbox, JavaScript',
    features: [
      'Feature walkthrough sections',
      'Pricing tiers and testimonials',
      'Responsive, conversion-focused layout',
    ],
  },
  {
    id: 'nft',
    title: 'NFT Market – Landing Page',
    category: 'landing-pages',
    sub: 'Landing Page',
    image: null,
    modalIcon: 'fa-solid fa-cube',
    overview:
      'Modern Web3 NFT marketplace exploration platform showcasing digital collectibles, auction timers, creator spotlights, and wallet connect simulation.',
    stack: 'HTML5, CSS3 Custom Properties, JavaScript',
    features: [
      'Digital collectible showcases',
      'Auction timers and creator spotlights',
      'Wallet connect simulation',
    ],
  },
  {
    id: 'weather',
    title: 'Weather App',
    category: 'websites',
    sub: 'Website',
    image: null,
    modalIcon: 'fa-solid fa-cloud-sun',
    overview:
      'A real-time weather forecasting application providing current temperatures, weather conditions, humidity, wind speeds, and 5-day forecasts for any city worldwide.',
    stack: 'HTML5, CSS3, JavaScript (Fetch API, Weather API)',
    features: ['Live weather lookups', '5-day forecast', 'Search any city'],
  },
  {
    id: 'calc',
    title: 'Calculator',
    category: 'websites',
    sub: 'Website',
    image: '/images/calculator.png',
    modalIcon: 'fa-solid fa-calculator',
    overview:
      'A precision arithmetic calculator application supporting decimal precision, operator precedence, clear/delete actions, and keyboard input integration.',
    stack: 'HTML5, CSS3 Grid, JavaScript DOM Manipulation',
    features: ['Operator precedence', 'Keyboard input', 'Clear and delete actions'],
  },
  {
    id: 'netflix',
    title: 'Netflix Clone',
    category: 'websites',
    sub: 'Website',
    image: null,
    modalIcon: 'fa-solid fa-film',
    overview:
      'A pixel-accurate clone of the Netflix streaming landing page featuring responsive hero banners, accordion FAQ toggles, email signup forms, and media carousels.',
    stack: 'HTML5, CSS3, JavaScript',
    features: ['Responsive hero banners', 'FAQ accordion', 'Email signup forms'],
  },
]

const filters = [
  { id: 'all', label: 'All Projects', icon: 'fa-solid fa-table-cells-large' },
  { id: 'websites', label: 'Websites', icon: 'fa-solid fa-desktop' },
  {
    id: 'landing-pages',
    label: 'Landing Pages',
    icon: 'fa-solid fa-window-maximize',
  },
  { id: 'ui-designs', label: 'UI Designs', icon: 'fa-solid fa-pen-ruler' },
]

const statCards = [
  { icon: 'fa-solid fa-code', value: '10+', text: 'Projects Completed', sub: 'and counting' },
  { icon: 'fa-regular fa-face-smile', value: '5+', text: 'Happy Clients', sub: 'satisfied worldwide' },
  { icon: 'fa-solid fa-trophy', value: '100%', text: 'Client Satisfaction', sub: 'my top priority' },
  { icon: 'fa-solid fa-rocket', value: '2+', text: 'Years Learning', sub: 'and improving daily' },
]

const codeLines = [
  <>
    <span className="c-kw">const</span> <span className="c-var">portfolio</span> = [
  </>,
  <>
    &nbsp;&nbsp;{'{'} <span className="c-prop">name</span>:{' '}
    <span className="c-str">&apos;PhoneNet&apos;</span>,{' '}
    <span className="c-prop">type</span>:{' '}
    <span className="c-str">&apos;E-Commerce&apos;</span> {'}'},
  </>,
  <>
    &nbsp;&nbsp;{'{'} <span className="c-prop">name</span>:{' '}
    <span className="c-str">&apos;TaskFlow&apos;</span>,{' '}
    <span className="c-prop">type</span>:{' '}
    <span className="c-str">&apos;SaaS&apos;</span> {'}'},
  </>,
  <>
    &nbsp;&nbsp;{'{'} <span className="c-prop">name</span>:{' '}
    <span className="c-str">&apos;NFT Market&apos;</span>,{' '}
    <span className="c-prop">type</span>:{' '}
    <span className="c-str">&apos;Web3&apos;</span> {'}'},
  </>,
  <>
    &nbsp;&nbsp;{'{'} <span className="c-prop">name</span>:{' '}
    <span className="c-str">&apos;Weather App&apos;</span>,{' '}
    <span className="c-prop">type</span>:{' '}
    <span className="c-str">&apos;API App&apos;</span> {'}'}
  </>,
  <>];</>,
]

export default function Portfolio() {
  const [filter, setFilter] = useState('all')
  const [openId, setOpenId] = useState(null)
  const active = projects.find((p) => p.id === openId)
  const visible = projects.filter((p) => filter === 'all' || p.category === filter)
  const featured = projects[0]

  return (
    <div className="page-portfolio">
      <main className="portfolio-page-wrapper">
        <section className="port-hero fade-in-section">
          <div className="port-hero-left">
            <div className="port-badge">
              <i className="fa-regular fa-folder-open"></i> My Work
            </div>
            <h1 className="port-hero-title">
              My Recent
              <span className="pink">Projects</span>
            </h1>
            <p className="port-hero-desc">
              Here are some of the projects I&apos;ve built. Each project was a
              challenge that helped me grow and sharpen my skills as a front-end
              developer.
            </p>
          </div>

          <div className="port-hero-visual">
            <div className="port-glow-back"></div>
            <div className="port-code-window">
              <div className="port-window-top">
                <span className="port-dot" style={{ background: '#FF5F56' }}></span>
                <span className="port-dot" style={{ background: '#FFBD2E' }}></span>
                <span className="port-dot" style={{ background: '#27C93F' }}></span>
              </div>
              <div className="port-code-body">
                {codeLines.map((line, i) => (
                  <div className="port-code-line" key={i}>
                    <span className="port-ln">{i + 1}</span>
                    <span>{line}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="port-float-badge p-html">
              <i className="fa-brands fa-html5"></i>
            </div>
            <div className="port-float-badge p-css">
              <i className="fa-brands fa-css3-alt"></i>
            </div>
            <div className="port-float-badge p-js">JS</div>
            <div className="port-float-badge p-code">
              <i className="fa-solid fa-code"></i>
            </div>
            <div className="port-float-badge p-react">
              <i className="fa-brands fa-react"></i>
            </div>
            <div className="port-float-badge p-sass">
              <i className="fa-brands fa-sass"></i>
            </div>
          </div>
        </section>

        <section className="fade-in-section">
          <div className="filter-tabs-row">
            {filters.map((f) => (
              <button
                key={f.id}
                className={`filter-tab-btn${filter === f.id ? ' active' : ''}`}
                data-filter={f.id}
                onClick={() => setFilter(f.id)}
              >
                <i className={f.icon}></i> {f.label}
              </button>
            ))}
          </div>
        </section>

        <section
          className="projects-six-grid fade-in-section"
          id="projectsContainer"
        >
          {visible.map((p) => (
            <div
              className="project-card"
              data-category={p.category}
              key={p.id}
              style={{ cursor: 'pointer' }}
              onClick={() => setOpenId(p.id)}
            >
              <div className="project-card-banner">
                {p.image ? (
                  <img src={p.image} alt={p.title} />
                ) : (
                  <div
                    aria-hidden="true"
                    style={{
                      width: '100%',
                      aspectRatio: '16 / 10',
                      display: 'grid',
                      placeItems: 'center',
                      fontSize: '2.5rem',
                      color: '#fff',
                      background:
                        'linear-gradient(135deg, #C90C8B 0%, #6D28D9 55%, #0F172A 100%)',
                    }}
                  >
                    <i className={p.modalIcon}></i>
                  </div>
                )}
              </div>
              <div className="project-card-info">
                <h3 className="project-card-title">{p.title}</h3>
                <span className="project-card-sub">{p.sub}</span>
                <div className="project-card-footer">
                  <div className="project-tech-tags">
                    <span className="tech-pill">HTML</span>
                    <span className="tech-pill">CSS</span>
                    <span className="tech-pill">JavaScript</span>
                  </div>
                  <a
                    href="#"
                    className="project-demo-link"
                    onClick={(e) => {
                      e.preventDefault()
                      setOpenId(p.id)
                    }}
                  >
                    Live Demo <i className="fa-solid fa-arrow-up-right-from-square"></i>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </section>

        <div className="view-more-row fade-in-section">
          <button
            className="view-more-btn"
            onClick={() => setOpenId(featured.id)}
          >
            View More Projects <i className="fa-solid fa-chevron-down"></i>
          </button>
        </div>

        <section className="featured-showcase-card fade-in-section">
          <div className="feat-mockup-stage">
            <img
              src={featured.image}
              alt="Featured Project Screenshot"
              style={{ width: '100%', borderRadius: 14, objectFit: 'cover' }}
            />
          </div>

          <div className="feat-content">
            <div className="feat-badge-row">
              <i className="fa-regular fa-star"></i> Featured Project
            </div>
            <h3>PhoneNet – E-commerce Website</h3>
            <p className="feat-desc">
              A fully responsive e-commerce website for buying smartphones,
              tablets and laptops. Users can browse products, add to cart and
              place orders seamlessly.
            </p>

            <div className="feat-challenge-grid">
              <div className="feat-challenge-box">
                <h5>
                  <i
                    className="fa-solid fa-bullseye"
                    style={{ color: 'var(--primary-pink)' }}
                  ></i>{' '}
                  The Challenge
                </h5>
                <p>
                  To design and build a fast, responsive and user-friendly
                  e-commerce platform that provides a smooth shopping experience
                  across all devices.
                </p>
              </div>
              <div className="feat-challenge-box">
                <h5>
                  <i
                    className="fa-solid fa-lightbulb"
                    style={{ color: '#FFB800' }}
                  ></i>{' '}
                  My Solution
                </h5>
                <p>
                  I implemented a clean UI, product filtering, cart
                  functionality and a responsive layout for all screen sizes.
                </p>
              </div>
            </div>

            <div className="feat-key-features">
              <h5>Key Features</h5>
              <ul className="feat-checklist">
                <li>
                  <i className="fa-solid fa-circle-check"></i> Product listings
                  with filtering &amp; search
                </li>
                <li>
                  <i className="fa-solid fa-circle-check"></i> Shopping cart
                  &amp; order summary
                </li>
                <li>
                  <i className="fa-solid fa-circle-check"></i> Responsive design
                  for all devices
                </li>
                <li>
                  <i className="fa-solid fa-circle-check"></i> Clean and modern
                  UI/UX
                </li>
              </ul>
            </div>

            <div className="feat-tech-used-row">
              <h5>Technologies Used</h5>
              <div className="feat-tech-badges">
                <span className="feat-tech-item">
                  <i className="fa-brands fa-html5" style={{ color: '#E44D26' }}></i>{' '}
                  HTML5
                </span>
                <span className="feat-tech-item">
                  <i
                    className="fa-brands fa-css3-alt"
                    style={{ color: '#264DE4' }}
                  ></i>{' '}
                  CSS3
                </span>
                <span className="feat-tech-item">
                  <i className="fa-brands fa-js" style={{ color: '#F7DF1E' }}></i>{' '}
                  JavaScript
                </span>
                <span className="feat-tech-item">
                  <i className="fa-brands fa-sass" style={{ color: '#CC6699' }}></i>{' '}
                  Sass
                </span>
                <span className="feat-tech-item">
                  <i
                    className="fa-solid fa-font-awesome"
                    style={{ color: '#38BDF8' }}
                  ></i>{' '}
                  Font Awesome
                </span>
              </div>
            </div>

            <div className="feat-actions">
              <a
                href="#"
                className="feat-btn-pink"
                onClick={(e) => {
                  e.preventDefault()
                  setOpenId(featured.id)
                }}
              >
                Live Demo <i className="fa-solid fa-arrow-up-right-from-square"></i>
              </a>
              <a
                href="https://github.com/solomon-webb"
                target="_blank"
                rel="noreferrer"
                className="feat-btn-outline"
              >
                View Code <i className="fa-brands fa-github"></i>
              </a>
            </div>
          </div>
        </section>

        <section className="port-stats-grid fade-in-section">
          {statCards.map((s) => (
            <div className="stat-card-box" key={s.text}>
              <div className="stat-icon-circle">
                <i className={s.icon}></i>
              </div>
              <div className="stat-text-info">
                <h3>{s.value}</h3>
                <p>
                  {s.text}
                  <br />
                  {s.sub}
                </p>
              </div>
            </div>
          ))}
        </section>
      </main>

      <Modal open={!!active} onClose={() => setOpenId(null)}>
        {active && (
          <>
            <div className="modal-header">
              <i className={active.modalIcon}></i>
              <h2>{active.title}</h2>
            </div>
            <div className="modal-body">
              {active.image && (
                <img
                  src={active.image}
                  alt={active.title}
                  style={{ width: '100%', borderRadius: 12, marginBottom: 18 }}
                />
              )}
              <h3>Project Overview</h3>
              <p>{active.overview}</p>
              <h3>Tech Stack</h3>
              <p>{active.stack}</p>
              <h3>Features</h3>
              <ul>
                {active.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <div className="modal-actions">
                <a href="#" className="modal-btn-pink" target="_blank" rel="noreferrer">
                  Live Demo <i className="fa-solid fa-arrow-up-right-from-square"></i>
                </a>
                <a href="#" className="modal-btn-outline" target="_blank" rel="noreferrer">
                  GitHub <i className="fa-brands fa-github"></i>
                </a>
              </div>
            </div>
          </>
        )}
      </Modal>
    </div>
  )
}
