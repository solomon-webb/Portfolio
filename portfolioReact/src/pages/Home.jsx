import { Link } from 'react-router-dom'

const stats = [
  {
    icon: 'fa-solid fa-code',
    iconClass: 'icon-purple',
    value: '10+',
    title: 'Projects Completed',
    sub: 'Personal & Client Projects',
  },
  {
    icon: 'fa-regular fa-face-smile',
    iconClass: 'icon-green',
    value: '5+',
    title: 'Happy Clients',
    sub: 'Worldwide Clients',
  },
  {
    icon: 'fa-solid fa-rocket',
    iconClass: 'icon-yellow',
    value: '2+',
    title: 'Years Learning',
    sub: 'Continuous Learning',
  },
  {
    icon: 'fa-regular fa-heart',
    iconClass: 'icon-pink',
    value: '100%',
    title: 'Passion',
    sub: 'For Clean Code',
  },
]

const tech = [
  { icon: 'fa-brands fa-html5', color: '#E44D26', label: 'HTML5' },
  { icon: 'fa-brands fa-css3-alt', color: '#264DE4', label: 'CSS3' },
  { icon: 'fa-brands fa-js', color: '#F7DF1E', label: 'JavaScript (ES6+)' },
  { icon: 'fa-brands fa-react', color: '#61DAFB', label: 'React.js' },
  {
    icon: 'fa-solid fa-mobile-screen-button',
    color: '#FF007A',
    label: 'Responsive Design',
  },
  {
    icon: 'fa-solid fa-network-wired',
    color: '#3ECF8E',
    label: 'RESTful APIs',
  },
  { icon: 'fa-brands fa-git-alt', color: '#F05032', label: 'Git' },
  { icon: 'fa-brands fa-github', color: undefined, label: 'GitHub' },
]

const socials = [
  { href: 'https://github.com/solomon-webb', icon: 'fa-brands fa-github' },
  {
    href: 'https://www.linkedin.com/in/towolawi-solomon-9096bb362',
    icon: 'fa-brands fa-linkedin-in',
  },
  { href: 'https://twitter.com', icon: 'fa-brands fa-twitter' },
  {
    href: 'https://www.instagram.com/solovibedamilare?igsh=OTRkM2ozbnlkdWEw',
    icon: 'fa-brands fa-instagram',
  },
  { href: 'https://wa.me/2348165164319?text=Hi%20Solomon%20Digital', icon: 'fa-brands fa-whatsapp' },
]

export default function Home() {
  return (
    <div className="page-home">
      <div className="home-dark-container">
        <main className="hero-main-wrapper fade-in-section">
          <div className="hero-content-left">
            <div className="badge-hello">
              <span>👋 Hello, I&apos;m</span>
            </div>
            <h1 className="hero-title-name">Solomon</h1>
            <h2 className="hero-title-role">
              Front-End <span>Developer</span>
            </h2>
            <p className="hero-tagline">
              Ideas Engineered. Experiences Delivered.
            </p>
            <p className="hero-description-text">
              I create responsive, user-friendly websites and web applications
              that are fast, accessible and visually appealing.
            </p>
            <div className="hero-action-btns">
              <Link to="/contact" className="btn-pink-filled">
                Hire Me Now <i className="fa-solid fa-arrow-right"></i>
              </Link>
              <a
                href="/portfolio/Beige Dark Gray Minimalist Web Developer Resume.pdf"
                download
                className="btn-dark-outline"
              >
                Download CV <i className="fa-solid fa-download"></i>
              </a>
            </div>
            <div className="hero-social-block">
              <span className="social-find-label">Find me on</span>
              <div className="social-icon-row">
                {socials.map((s) => (
                  <a
                    key={s.icon}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="social-icon-circle"
                  >
                    <i className={s.icon}></i>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="hero-image-right">
            <div className="photo-neon-ring">
              <img
                src="/images/hero.jpg"
                alt="Solomon Towolawi - Front-End Developer"
              />
            </div>
            <div className="decorative-dots"></div>
          </div>
        </main>

        <div className="stats-metrics-bar fade-in-section">
          {stats.map((s) => (
            <div className="stat-item" key={s.title}>
              <div className={`stat-icon-wrapper ${s.iconClass}`}>
                <i className={s.icon}></i>
              </div>
              <div className="stat-details">
                <h3>{s.value}</h3>
                <h4>{s.title}</h4>
                <p>{s.sub}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="tech-stack-bar fade-in-section">
          <div className="tech-stack-header">
            <h3>Technologies I work with</h3>
          </div>
          <div className="tech-badges-grid">
            {tech.map((t) => (
              <div className="tech-badge-card" key={t.label}>
                <i className={t.icon} style={{ color: t.color }}></i>
                <span>{t.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
