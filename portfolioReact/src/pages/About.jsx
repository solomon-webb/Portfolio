import { Link } from 'react-router-dom'
import './about.css'

const stats = [
  { icon: 'fa-solid fa-code', cls: 'pink', value: '10+', label: 'Projects Completed' },
  { icon: 'fa-regular fa-face-smile', cls: 'green', value: '5+', label: 'Happy Clients' },
  { icon: 'fa-solid fa-trophy', cls: 'gold', value: '2+', label: 'Years Learning' },
  { icon: 'fa-regular fa-star', cls: 'purple', value: '100%', label: 'Passion' },
]

const doItems = [
  {
    icon: 'fa-solid fa-desktop',
    title: 'Build responsive websites',
    text: 'I create websites that work perfectly on all devices from mobile phones to large desktop screens.',
  },
  {
    icon: 'fa-solid fa-palette',
    title: 'Bring designs to life',
    text: 'I turn UI/UX designs into interactive and functional websites with clean code.',
  },
  {
    icon: 'fa-solid fa-user-check',
    title: 'Improve user experience',
    text: 'I focus on creating smooth, intuitive and enjoyable user experiences.',
  },
  {
    icon: 'fa-solid fa-bolt',
    title: 'Optimize for performance',
    text: 'I build fast-loading websites that provide the best performance for users.',
  },
]

const timeline = [
  {
    icon: 'fa-solid fa-rocket',
    year: '2023',
    title: 'Started My Journey',
    text: 'I started learning HTML, CSS and JavaScript and built my first simple websites.',
  },
  {
    icon: 'fa-solid fa-code',
    year: '2024',
    title: 'Built Real Projects',
    text: 'I built more advanced projects and improved my skills in JavaScript and responsive design.',
  },
  {
    icon: 'fa-solid fa-chart-line',
    year: '2025',
    title: 'Focused on Growth',
    text: 'I started building larger projects and exploring modern JavaScript frameworks and best practices.',
  },
  {
    icon: 'fa-regular fa-star',
    year: 'Now',
    title: 'Building the Future',
    text: "I'm continuously learning, building and helping businesses bring their ideas to life on the web.",
  },
]

const interests = [
  { icon: 'fa-solid fa-pen-nib', title: 'Design', text: 'I love clean, modern and minimalist design.' },
  {
    icon: 'fa-solid fa-puzzle-piece',
    title: 'Problem Solving',
    text: 'I enjoy solving problems and building solutions.',
  },
  {
    icon: 'fa-solid fa-microchip',
    title: 'Technology',
    text: 'I love exploring new tech and staying updated.',
  },
  {
    icon: 'fa-solid fa-chart-simple',
    title: 'Personal Growth',
    text: "I'm focused on becoming a better developer daily.",
  },
]

export default function About() {
  return (
    <div className="page-about">
      <div className="abt-hero fade-in-section">
        <div>
          <div className="abt-badge">
            <i className="fa-solid fa-user"></i> About Me
          </div>
          <h1 className="abt-hero-title">
            Get to know
            <span className="pink">Solomon</span>
          </h1>
          <p className="abt-hero-bio">
            I&apos;m a passionate Front-End Developer who loves turning ideas
            into responsive, user-friendly and visually appealing websites. I
            focus on clean code, great user experience and modern design
            principles.
          </p>
          <div className="abt-meta">
            <div className="abt-meta-item">
              <i className="fa-solid fa-location-dot"></i> Lagos, Nigeria
            </div>
            <div className="abt-meta-item">
              <i className="fa-solid fa-envelope"></i> towolawisolomon0@gmail.com
            </div>
            <div className="abt-meta-item">
              <i className="fa-regular fa-calendar-check"></i> Available for work
            </div>
          </div>
          <div className="abt-hero-btns">
            <a
              href="/portfolio/Beige Dark Gray Minimalist Web Developer Resume.pdf"
              download
              className="abt-btn-primary"
            >
              <i className="fa-solid fa-download"></i> Download CV
            </a>
            <a
              href="https://wa.me/2348165164319?text=Hi%20Solomon,%20I%20want%20to%20hire%20you"
              target="_blank"
              rel="noreferrer"
              className="abt-btn-outline"
            >
              Hire Me Now
            </a>
          </div>
        </div>

        <div className="abt-photo-wrap">
          <div className="abt-photo-frame">
            <img src="/images/about.jpg" alt="Solomon Towolawi" />
          </div>
          <div className="abt-dots-grid">
            {Array.from({ length: 25 }).map((_, i) => (
              <span key={i}></span>
            ))}
          </div>
        </div>
      </div>

      <div className="abt-stats fade-in-section">
        <div className="abt-stats-inner">
          {stats.map((s) => (
            <div className="abt-stat-item" key={s.label}>
              <div className={`abt-stat-icon ${s.cls}`}>
                <i className={s.icon}></i>
              </div>
              <div className="abt-stat-body">
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="abt-mid fade-in-section">
        <div className="abt-card">
          <div className="abt-section-label">
            <i className="fa-solid fa-user"></i> About Me
          </div>
          <h2>Who I Am</h2>
          <p>
            I am a dedicated front-end developer with a strong focus on building
            responsive and interactive websites. I enjoy solving problems,
            learning new technologies, and creating digital experiences that
            make an impact.
          </p>
          <p>
            I believe in continuous learning and always strive to write clean,
            maintainable code while paying attention to details and performance.
          </p>
          <ul className="abt-checklist">
            <li>
              <i className="fa-solid fa-circle-check"></i> Clean, maintainable
              and scalable code
            </li>
            <li>
              <i className="fa-solid fa-circle-check"></i> Focus on performance
              and accessibility
            </li>
            <li>
              <i className="fa-solid fa-circle-check"></i> Pixel-perfect and
              responsive design
            </li>
            <li>
              <i className="fa-solid fa-circle-check"></i> Great communication
              and collaboration
            </li>
          </ul>
        </div>

        <div className="abt-card">
          <div className="abt-section-label">
            <i className="fa-solid fa-code"></i> What I Do
          </div>
          <h2>What I Do</h2>
          <div className="abt-do-list">
            {doItems.map((item) => (
              <div className="abt-do-item" key={item.title}>
                <div className="abt-do-icon">
                  <i className={item.icon}></i>
                </div>
                <div className="abt-do-text">
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="abt-page fade-in-section" style={{ marginBottom: 30 }}>
        <div className="abt-timeline-section">
          <h2>My Journey</h2>
          <div className="abt-timeline">
            {timeline.map((t) => (
              <div className="abt-tl-item" key={t.year}>
                <div className="abt-tl-dot">
                  <i className={t.icon}></i>
                </div>
                <div>
                  <div className="abt-tl-year">{t.year}</div>
                  <h4>{t.title}</h4>
                  <p>{t.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="abt-bottom fade-in-section">
        <div className="abt-card">
          <div className="abt-section-label">
            <i className="fa-solid fa-graduation-cap"></i> Education
          </div>
          <h2>Education</h2>

          <div className="abt-edu-item">
            <div className="abt-edu-dot"></div>
            <div className="abt-edu-info">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: 8,
                }}
              >
                <h4>Cisto High School</h4>
                <span className="abt-edu-badge completed">Completed</span>
              </div>
              <div className="abt-edu-sub">Secondary School Education</div>
            </div>
          </div>

          <div className="abt-edu-item">
            <div className="abt-edu-dot"></div>
            <div className="abt-edu-info">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: 8,
                }}
              >
                <h4>Frontend Development Certification</h4>
                <span className="abt-edu-badge completed">Completed</span>
              </div>
              <div className="abt-edu-sub">
                HTML5, CSS3, JavaScript &amp; React.js
              </div>
              <p>
                Completed a comprehensive certification covering modern frontend
                technologies, responsive design and web best practices.
              </p>
            </div>
          </div>
        </div>

        <div className="abt-card">
          <div className="abt-section-label">
            <i className="fa-solid fa-heart"></i> Interests &amp; Beyond Code
          </div>
          <h2>Interests &amp; Beyond Code</h2>
          <div className="abt-interests-grid">
            {interests.map((i) => (
              <div className="abt-interest-item" key={i.title}>
                <div className="abt-interest-icon">
                  <i className={i.icon}></i>
                </div>
                <div className="abt-interest-text">
                  <h4>{i.title}</h4>
                  <p>{i.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="abt-cta fade-in-section">
        <div className="abt-cta-inner">
          <div className="abt-cta-left">
            <div className="abt-cta-avatar">
              <i className="fa-solid fa-envelope"></i>
            </div>
            <div className="abt-cta-text">
              <h3>Let&apos;s work together!</h3>
              <p>
                I&apos;m open to new opportunities and exciting projects.
                Let&apos;s build something amazing.
              </p>
            </div>
          </div>
          <Link to="/contact" className="abt-btn-primary">
            Let&apos;s Chat <i className="fa-solid fa-comments"></i>
          </Link>
        </div>
      </div>
    </div>
  )
}
