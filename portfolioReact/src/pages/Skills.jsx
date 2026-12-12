import { Link } from 'react-router-dom'
import './skills.css'

const heroFeatures = [
  {
    icon: 'fa-solid fa-gear',
    title: 'Clean & Maintainable Code',
    text: 'I write clean, well-structured and scalable code.',
  },
  {
    icon: 'fa-solid fa-desktop',
    title: 'Performance Focused',
    text: 'I build fast-loading websites with great user experience.',
  },
  {
    icon: 'fa-solid fa-mobile-screen-button',
    title: 'Responsive First',
    text: 'I create websites that look great on all devices.',
  },
]

const skillBars = [
  { icon: 'fa-brands fa-html5', color: '#e44d26', name: 'HTML5', pct: 95 },
  { icon: 'fa-brands fa-css3-alt', color: '#264de4', name: 'CSS3', pct: 90 },
  { icon: 'fa-brands fa-js', color: '#f7df1e', name: 'JavaScript (ES6+)', pct: 88 },
  {
    icon: 'fa-solid fa-laptop-code',
    color: '#ff007a',
    name: 'Responsive Design',
    pct: 92,
  },
  { icon: 'fa-brands fa-react', color: '#61dafb', name: 'React.js', pct: 82 },
  { icon: 'fa-solid fa-code', color: '#e06c75', name: 'DOM Manipulation', pct: 80 },
  { icon: 'fa-brands fa-git-alt', color: '#f05032', name: 'Git & GitHub', pct: 85 },
]

const goodAt = [
  {
    icon: 'fa-solid fa-display',
    title: 'Building Responsive UI',
    text: 'I create layouts that adapt perfectly to any screen size.',
  },
  {
    icon: 'fa-solid fa-pen-nib',
    title: 'Clean UI Implementation',
    text: 'I turn designs into clean, modern and pixel-perfect interfaces.',
  },
  {
    icon: 'fa-solid fa-bolt',
    title: 'Interactive Elements',
    text: 'I add interactivity with JavaScript to create engaging experiences.',
  },
  {
    icon: 'fa-solid fa-window-restore',
    title: 'Cross Browser Compatibility',
    text: 'I make sure websites work smoothly across all major browsers.',
  },
  {
    icon: 'fa-solid fa-gauge-high',
    title: 'Performance Optimization',
    text: 'I follow best practices to ensure fast and efficient websites.',
  },
]

const tools = [
  { icon: 'fa-solid fa-code', color: '#007acc', name: 'VS Code' },
  { icon: 'fa-brands fa-git-alt', color: '#f05032', name: 'Git' },
  { icon: 'fa-brands fa-github', color: '#333', name: 'GitHub' },
  { icon: 'fa-brands fa-figma', color: '#f24e1e', name: 'Figma' },
  { icon: 'fa-brands fa-chrome', color: '#4285f4', name: 'Chrome DevTools' },
  { icon: 'fa-brands fa-npm', color: '#cb3837', name: 'npm' },
  { icon: 'fa-solid fa-shield-halved', color: '#4b32c3', name: 'ESLint' },
  {
    icon: 'fa-solid fa-wand-magic-sparkles',
    color: '#f7b93e',
    name: 'Prettier',
  },
]

const actionCards = [
  {
    icon: 'fa-brands fa-html5',
    badge: { background: 'rgba(228, 77, 38, 0.15)', color: '#e44d26' },
    title: 'HTML5',
    items: [
      'Semantic & accessible markup',
      'Forms & validations',
      'SEO best practices',
      'Web accessibility',
    ],
  },
  {
    icon: 'fa-brands fa-css3-alt',
    badge: { background: 'rgba(38, 77, 228, 0.15)', color: '#264de4' },
    title: 'CSS3',
    items: [
      'Modern layouts (Flexbox, Grid)',
      'Animations & transitions',
      'Custom properties (CSS Variables)',
      'Responsive & mobile-first',
    ],
  },
  {
    icon: 'fa-brands fa-js',
    badge: { background: 'rgba(247, 223, 30, 0.15)', color: '#f7df1e' },
    title: 'JavaScript (ES6+)',
    items: [
      'DOM manipulation',
      'ES6+ features',
      'Async JavaScript (Promises, Async/Await)',
      'Events & form handling',
    ],
  },
  {
    icon: 'fa-brands fa-react',
    badge: { background: 'rgba(97, 218, 251, 0.15)', color: '#61dafb' },
    title: 'React.js',
    items: [
      'Component-based architecture',
      'Hooks & state management',
      'JSX & virtual DOM',
      'Single page applications',
    ],
  },
]

const legend = [
  { color: '#ff007a', label: 'HTML5', pct: '95%' },
  { color: '#3a82f6', label: 'CSS3', pct: '90%' },
  { color: '#facc15', label: 'JavaScript', pct: '88%' },
  { color: '#06b6d4', label: 'Responsive', pct: '92%' },
  { color: '#a855f7', label: 'Others', pct: '85%' },
]

export default function Skills() {
  return (
    <div className="page-skills">
      <main className="skills-page-wrapper">
        <section className="skills-hero fade-in-section">
          <div className="skills-hero-left">
            <div className="skills-badge">
              <i className="fa-solid fa-tag"></i> My Skills
            </div>
            <h1 className="skills-hero-title">
              My Front-End
              <span className="pink">Skills</span>
            </h1>
            <p className="skills-hero-desc">
              I build modern, responsive and interactive user interfaces with
              clean code and great attention to detail.
            </p>

            <div className="skills-hero-features">
              {heroFeatures.map((f) => (
                <div className="hero-feat-item" key={f.title}>
                  <div className="hero-feat-icon">
                    <i className={f.icon}></i>
                  </div>
                  <div className="hero-feat-text">
                    <h4>{f.title}</h4>
                    <p>{f.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="skills-hero-visual">
            <div className="monitor-glow-back"></div>
            <div className="code-screen-container">
              <div className="screen-top-bar">
                <span className="screen-dot dot-red"></span>
                <span className="screen-dot dot-yellow"></span>
                <span className="screen-dot dot-green"></span>
              </div>
              <div className="screen-content">
                <div className="code-line">
                  <span className="line-num">1</span>
                  <span>
                    <span className="code-kw">const</span>{' '}
                    <span className="code-var">developer</span> = {'{'}
                  </span>
                </div>
                <div className="code-line">
                  <span className="line-num">2</span>
                  <span>
                    &nbsp;&nbsp;<span className="code-prop">name</span>:{' '}
                    <span className="code-str">&apos;Solomon&apos;</span>,
                  </span>
                </div>
                <div className="code-line">
                  <span className="line-num">3</span>
                  <span>
                    &nbsp;&nbsp;<span className="code-prop">role</span>:{' '}
                    <span className="code-str">&apos;Front-End Dev&apos;</span>,
                  </span>
                </div>
                <div className="code-line">
                  <span className="line-num">4</span>
                  <span>
                    &nbsp;&nbsp;<span className="code-prop">passion</span>:{' '}
                    <span className="code-str">&apos;Clean UI/UX&apos;</span>,
                  </span>
                </div>
                <div className="code-line">
                  <span className="line-num">5</span>
                  <span>
                    &nbsp;&nbsp;<span className="code-fn">buildAwesome</span>:{' '}
                    () =&gt; {'{'}
                  </span>
                </div>
                <div className="code-line">
                  <span className="line-num">6</span>
                  <span>
                    &nbsp;&nbsp;&nbsp;&nbsp;
                    <span className="code-kw">return</span>{' '}
                    <span className="code-str">
                      &apos;Fast &amp; Responsive&apos;
                    </span>
                    ;
                  </span>
                </div>
                <div className="code-line">
                  <span className="line-num">7</span>
                  <span>&nbsp;&nbsp;{'}'}</span>
                </div>
                <div className="code-line">
                  <span className="line-num">8</span>
                  <span>{'};'}</span>
                </div>
              </div>
            </div>

            <div className="float-badge float-js">JS</div>
            <div className="float-badge float-css">
              <i className="fa-brands fa-css3-alt"></i>
            </div>
            <div className="float-badge float-html">
              <i className="fa-brands fa-html5"></i>
            </div>
          </div>
        </section>

        <section className="skills-two-col fade-in-section">
          <div className="skills-card">
            <div className="card-header-row">
              <div className="card-header-icon">
                <i className="fa-solid fa-chart-column"></i>
              </div>
              <div className="card-header-title">
                <h3>Technical Skills</h3>
                <p>Technologies I work with and my proficiency level</p>
              </div>
            </div>

            <div className="skill-bar-list">
              {skillBars.map((s) => (
                <div className="skill-bar-item" key={s.name}>
                  <div className="skill-tech-icon" style={{ color: s.color }}>
                    <i className={s.icon}></i>
                  </div>
                  <span className="skill-tech-name">{s.name}</span>
                  <div className="skill-track">
                    <div className="skill-fill" style={{ width: `${s.pct}%` }}></div>
                  </div>
                  <span className="skill-percentage">{s.pct}%</span>
                </div>
              ))}
            </div>
          </div>

          <div className="skills-card">
            <div className="card-header-row">
              <div className="card-header-icon">
                <i className="fa-regular fa-star"></i>
              </div>
              <div className="card-header-title">
                <h3>What I&apos;m Good At</h3>
              </div>
            </div>

            <div className="good-at-list">
              {goodAt.map((g) => (
                <div className="good-at-item" key={g.title}>
                  <div className="good-at-icon-box">
                    <i className={g.icon}></i>
                  </div>
                  <div className="good-at-text">
                    <h4>{g.title}</h4>
                    <p>{g.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="skills-card fade-in-section">
          <div className="card-header-row">
            <div className="card-header-icon">
              <i className="fa-solid fa-toolbox"></i>
            </div>
            <div className="card-header-title">
              <h3>Tools &amp; Technologies</h3>
              <p>Tools that help me build better and faster</p>
            </div>
          </div>

          <div className="tools-grid">
            {tools.map((t) => (
              <div className="tool-card" key={t.name}>
                <div className="tool-icon" style={{ color: t.color }}>
                  <i className={t.icon}></i>
                </div>
                <span className="tool-name">{t.name}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="skills-card fade-in-section">
          <div className="card-header-row">
            <div className="card-header-icon">
              <i className="fa-solid fa-lightbulb"></i>
            </div>
            <div className="card-header-title">
              <h3>My Skills in Action</h3>
              <p>How I use my skills to build amazing things</p>
            </div>
          </div>

          <div className="action-cards-grid">
            {actionCards.map((a) => (
              <div className="action-card" key={a.title}>
                <div className="action-card-header">
                  <div className="action-tech-badge" style={a.badge}>
                    <i className={a.icon}></i>
                  </div>
                  <h4>{a.title}</h4>
                </div>
                <ul className="action-bullet-list">
                  {a.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="skills-three-col fade-in-section">
          <div className="skills-card">
            <div className="card-header-row">
              <div className="card-header-icon">
                <i className="fa-solid fa-book-open"></i>
              </div>
              <div className="card-header-title">
                <h3>Currently Learning</h3>
              </div>
            </div>
            <ul className="learning-list">
              <li>
                <i className="fa-solid fa-circle"></i> Advanced JavaScript
                Concepts
              </li>
              <li>
                <i className="fa-solid fa-circle"></i> React.js
              </li>
              <li>
                <i className="fa-solid fa-circle"></i> TypeScript
              </li>
              <li>
                <i className="fa-solid fa-circle"></i> Animation Libraries (GSAP)
              </li>
            </ul>
          </div>

          <div className="skills-card">
            <div className="card-header-row">
              <div className="card-header-icon">
                <i className="fa-solid fa-bullseye"></i>
              </div>
              <div className="card-header-title">
                <h3>Learning Approach</h3>
              </div>
            </div>
            <p className="approach-text">
              I believe in consistent practice and building real projects. I
              learn by doing, exploring new technologies and solving real-world
              problems.
            </p>
            <div className="quote-box">
              <p>
                <i className="fa-solid fa-quote-left quote-icon"></i> The more I
                learn, the more I build.
              </p>
              <span>— Solomon</span>
            </div>
          </div>

          <div className="skills-card">
            <div className="card-header-row">
              <div className="card-header-icon">
                <i className="fa-regular fa-star"></i>
              </div>
              <div className="card-header-title">
                <h3>Skills Overview</h3>
              </div>
            </div>

            <div className="overview-chart-wrapper">
              <div className="donut-chart-box">
                <svg className="donut-chart-svg" viewBox="0 0 100 100">
                  <circle className="donut-circle-bg" cx="50" cy="50" r="38"></circle>
                  <circle className="donut-segment seg-html" cx="50" cy="50" r="38"></circle>
                  <circle className="donut-segment seg-css" cx="50" cy="50" r="38"></circle>
                  <circle className="donut-segment seg-js" cx="50" cy="50" r="38"></circle>
                  <circle className="donut-segment seg-resp" cx="50" cy="50" r="38"></circle>
                  <circle className="donut-segment seg-other" cx="50" cy="50" r="38"></circle>
                </svg>
              </div>

              <div className="chart-legend">
                {legend.map((l) => (
                  <div className="legend-item" key={l.label}>
                    <div className="legend-left">
                      <span
                        className="legend-dot"
                        style={{ background: l.color }}
                      ></span>{' '}
                      {l.label}
                    </div>
                    <span className="legend-pct">{l.pct}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="overall-prof-row">
              <span>Overall Proficiency</span>
              <strong>90%</strong>
              <div className="overall-track">
                <div className="overall-fill"></div>
              </div>
            </div>
          </div>
        </section>

        <section className="skills-cta-card fade-in-section">
          <div className="skills-cta-left">
            <div className="skills-cta-icon-circle">
              <i className="fa-solid fa-rocket"></i>
            </div>
            <div className="skills-cta-text">
              <h3>
                I&apos;m always improving my skills and building better
                experiences.
              </h3>
              <p>Let&apos;s work together on your next project.</p>
            </div>
          </div>
          <Link to="/contact" className="skills-cta-btn">
            Let&apos;s Work Together <i className="fa-solid fa-arrow-right"></i>
          </Link>
        </section>
      </main>
    </div>
  )
}
