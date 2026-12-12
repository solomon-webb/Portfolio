import { useState } from 'react'
import { Link } from 'react-router-dom'
import Modal from '../components/Modal.jsx'
import './services.css'

const services = [
  {
    id: 'webDev',
    icon: 'fa-solid fa-desktop',
    title: 'Website Development',
    desc: 'I build responsive, fast and modern websites from scratch tailored to your requirements.',
    bullets: [
      'Custom Websites',
      'Mobile-First Design',
      'Cross-Browser Compatible',
      'SEO Friendly',
    ],
    modalIcon: 'fa-solid fa-code',
    included: [
      'Responsive Website Architecture & Clean Layouts',
      'Front-End Engineering with Modern HTML5, CSS3, & ES6+ JavaScript',
      'React.js Single Page Application Architecture',
      'Speed & SEO Optimization',
      'Cross-Browser QA & Mobile Testing',
      'Deployment to Netlify / Vercel / GitHub Pages',
    ],
    stack: 'HTML5, CSS3, JavaScript (ES6+), React.js, Git',
    timeline: 'Typical delivery: 1–3 weeks depending on project scope.',
  },
  {
    id: 'landing',
    icon: 'fa-solid fa-window-maximize',
    title: 'Landing Page Design',
    desc: 'High-converting landing pages that grab attention and turn visitors into customers.',
    bullets: [
      'Modern & Attractive UI',
      'Clear Call-to-Action',
      'Lead Generation Focused',
      'Fast & Lightweight',
    ],
    modalIcon: 'fa-solid fa-window-maximize',
    included: [
      'High-converting layout structured for maximum lead generation',
      'Modern, attractive typography and color palettes',
      'Clear Call-to-Actions (CTAs) and conversion funnels',
      'Fast and lightweight assets for sub-second loading',
      'Mobile responsive design tested on all viewports',
    ],
    stack: null,
    timeline: 'Typical delivery: 3–7 business days.',
  },
  {
    id: 'responsive',
    icon: 'fa-solid fa-mobile-screen-button',
    title: 'Responsive Design',
    desc: 'I make sure your website looks perfect and works smoothly on all screen sizes.',
    bullets: [
      'Mobile, Tablet & Desktop',
      'Flexible Layouts',
      'Better User Experience',
      'Consistent Design',
    ],
    modalIcon: 'fa-solid fa-mobile-screen-button',
    included: [
      'Mobile-first CSS architecture with fluid breakpoints',
      'Seamless adaptation across phones, tablets, laptops, and ultra-wide screens',
      'Touch-friendly navigation menus and interactive buttons',
      'Flexible CSS Grid & Flexbox layouts',
    ],
    stack: null,
    timeline: 'Typical delivery: 2–5 business days.',
  },
  {
    id: 'uiux',
    icon: 'fa-solid fa-code',
    title: 'UI/UX Implementation',
    desc: 'I turn Figma, Adobe XD or any design into clean, pixel-perfect and functional websites.',
    bullets: [
      'Figma to HTML/CSS',
      'Pixel-Perfect Accuracy',
      'Clean & Organized Code',
      'Reusable Components',
    ],
    modalIcon: 'fa-solid fa-palette',
    included: [
      'Conversion of Figma, Adobe XD, or Sketch files to code',
      '100% pixel-perfect implementation matching original design specs',
      'Reusable modular components and CSS design tokens',
      'Smooth CSS micro-interactions and scroll animations',
    ],
    stack: null,
    timeline: 'Typical delivery: 1–2 weeks.',
  },
  {
    id: 'redesign',
    icon: 'fa-solid fa-gauge-high',
    title: 'Website Redesign',
    desc: 'I redesign your existing website to make it modern, user-friendly and more efficient.',
    bullets: [
      'Modern Look & Feel',
      'Better Performance',
      'Improved UX',
      'Updated Codebase',
    ],
    modalIcon: 'fa-solid fa-gauge-high',
    included: [
      'Audit of current website aesthetics, usability, and speed bottlenecks',
      'Modern visual overhaul aligned with current design standards',
      'Code refactoring for better maintenance and scalability',
      'SEO enhancements and accessibility fixes',
    ],
    stack: null,
    timeline: 'Typical delivery: 1–3 weeks.',
  },
]

const process = [
  { icon: 'fa-solid fa-comments', num: '01', title: 'Discuss', text: 'We discuss your idea, goals and requirements.' },
  { icon: 'fa-solid fa-file-lines', num: '02', title: 'Plan', text: 'I analyze and create a clear plan for your project.' },
  {
    icon: 'fa-solid fa-compass-drafting',
    num: '03',
    title: 'Design',
    text: 'I design the layout and bring your vision to life.',
  },
  {
    icon: 'fa-solid fa-code',
    num: '04',
    title: 'Develop',
    text: 'I build your website with clean, efficient and scalable code.',
  },
  {
    icon: 'fa-solid fa-circle-check',
    num: '05',
    title: 'Deliver',
    text: 'I test everything and deliver a high-quality product.',
  },
]

const why = [
  { icon: 'fa-regular fa-clock', title: 'On-Time Delivery', text: 'I respect deadlines and deliver on time.' },
  {
    icon: 'fa-regular fa-comment-dots',
    title: 'Clear Communication',
    text: 'I keep you updated at every step of your project.',
  },
  {
    icon: 'fa-regular fa-face-smile',
    title: 'Client Satisfaction',
    text: 'Your satisfaction is my top priority.',
  },
  {
    icon: 'fa-solid fa-code',
    title: 'Clean & Maintainable Code',
    text: 'Well-structured code for better performance.',
  },
  {
    icon: 'fa-solid fa-headset',
    title: 'Support After Delivery',
    text: 'I provide support even after project completion.',
  },
  {
    icon: 'fa-solid fa-dollar-sign',
    title: 'Affordable Pricing',
    text: 'Quality services at fair and affordable rates.',
  },
]

const tech = [
  { icon: 'fa-brands fa-html5', color: '#e44d26', name: 'HTML5' },
  { icon: 'fa-brands fa-css3-alt', color: '#264de4', name: 'CSS3' },
  { icon: 'fa-brands fa-js', color: '#f7df1e', name: 'JavaScript' },
  { icon: 'fa-brands fa-sass', color: '#cc6699', name: 'Sass' },
  { icon: 'fa-brands fa-react', color: '#61dafb', name: 'React.js' },
  {
    icon: 'fa-brands fa-github',
    color: 'var(--github-icon-color)',
    name: 'Git & GitHub',
  },
  { icon: 'fa-brands fa-figma', color: '#f24e1e', name: 'Figma' },
]

const testimonials = [
  {
    text: '"Solomon did an amazing job on our website. The design is modern, responsive and the performance is excellent!"',
    name: 'Daniel Okoro',
    role: 'CEO, DoroTech',
  },
  {
    text: '"Great communication, fast delivery and top notch quality. I highly recommend Solomon for any front-end project."',
    name: 'Amaka Johnson',
    role: 'Founder, CJ Collections',
  },
  {
    text: '"He transformed our ideas into a beautiful landing page that increased our leads significantly!"',
    name: 'Michael Adeyemi',
    role: 'Marketing Manager',
  },
]

export default function Services() {
  const [openId, setOpenId] = useState(null)
  const active = services.find((s) => s.id === openId)

  return (
    <div className="page-services">
      <main className="services-page-wrapper">
        <section className="services-hero fade-in-section">
          <div className="services-hero-left">
            <div className="srv-badge">
              <i className="fa-regular fa-star"></i> My Services
            </div>
            <h1 className="srv-hero-title">
              Services I Offer
              <br />
              to Help You <span className="pink">Succeed</span>
            </h1>
            <p className="srv-hero-desc">
              I help businesses and individuals bring their ideas to life with
              clean, modern, and high-performing front-end solutions.
            </p>

            <div className="srv-hero-features">
              <div className="srv-feat-item">
                <div className="srv-feat-icon">
                  <i className="fa-solid fa-desktop"></i>
                </div>
                <div className="srv-feat-text">
                  <h4>Clean &amp; Modern Design</h4>
                  <p>Designs that look great and represent your brand.</p>
                </div>
              </div>
              <div className="srv-feat-item">
                <div className="srv-feat-icon">
                  <i className="fa-solid fa-mobile-screen-button"></i>
                </div>
                <div className="srv-feat-text">
                  <h4>Responsive &amp; Mobile-First</h4>
                  <p>Websites that work perfectly on all devices.</p>
                </div>
              </div>
              <div className="srv-feat-item">
                <div className="srv-feat-icon">
                  <i className="fa-solid fa-gauge-high"></i>
                </div>
                <div className="srv-feat-text">
                  <h4>Performance Focused</h4>
                  <p>Fast-loading, optimized and SEO-friendly websites.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="srv-hero-visual">
            <div className="laptop-glow-back"></div>
            <div className="laptop-container">
              <div className="laptop-top-bar">
                <span style={{ background: '#ff5f56' }}></span>
                <span style={{ background: '#ffbd2e' }}></span>
                <span style={{ background: '#27c93f' }}></span>
              </div>
              <div className="laptop-screen-content">
                <div className="screen-badge">Portfolio Preview</div>
                <h3>
                  We build digital experiences that <span>inspire.</span>
                </h3>
                <p>
                  High-performance frontend architecture with pixel-perfect
                  attention to detail and modern UI design.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="fade-in-section" style={{ marginBottom: 70 }}>
          <div className="section-title-center">
            <h2>
              What I Can Do <span className="pink">For You</span>
            </h2>
            <p>High-quality front-end services that are tailored to your needs.</p>
          </div>

          <div className="services-five-grid">
            {services.map((s) => (
              <div className="service-card-item" key={s.id}>
                <div>
                  <div className="service-icon-box">
                    <i className={s.icon}></i>
                  </div>
                  <h3>{s.title}</h3>
                  <p className="srv-desc">{s.desc}</p>
                  <ul className="service-bullet-list">
                    {s.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
                <button
                  className="service-learn-more"
                  onClick={() => setOpenId(s.id)}
                >
                  Learn More <i className="fa-solid fa-arrow-right"></i>
                </button>
              </div>
            ))}
          </div>
        </section>

        <section className="process-section fade-in-section">
          <div className="section-title-center">
            <h2>
              My <span className="pink">Process</span>
            </h2>
            <p>A simple and effective process to deliver the best results.</p>
          </div>

          <div className="process-steps-row">
            {process.map((p) => (
              <div className="process-step-node" key={p.num}>
                <div className="process-icon-circle">
                  <i className={p.icon}></i>
                </div>
                <span className="process-step-num">{p.num}</span>
                <h4>{p.title}</h4>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="why-tech-two-col fade-in-section">
          <div className="why-card-wrapper">
            <h3>
              Why <span className="pink">Work With Me?</span>
            </h3>
            <div className="why-grid">
              {why.map((w) => (
                <div className="why-item" key={w.title}>
                  <div className="why-icon">
                    <i className={w.icon}></i>
                  </div>
                  <h4>{w.title}</h4>
                  <p>{w.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="tech-box-wrapper">
            <h3>Technologies I Use</h3>
            <p className="tech-sub">
              I use modern technologies to build fast and beautiful web
              experiences.
            </p>
            <div className="tech-badge-grid">
              {tech.map((t) => (
                <div className="tech-mini-card" key={t.name}>
                  <i className={t.icon} style={{ color: t.color }}></i>
                  <span>{t.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="testimonials-section fade-in-section">
          <div className="section-title-center">
            <h2>
              What <span className="pink">Clients</span> Say
            </h2>
          </div>

          <div className="testimonials-carousel-wrap">
            <div className="testimonials-grid">
              {testimonials.map((t) => (
                <div className="testi-card" key={t.name}>
                  <div>
                    <div className="testi-stars">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <i className="fa-solid fa-star" key={i}></i>
                      ))}
                    </div>
                    <p className="testi-text">{t.text}</p>
                  </div>
                  <div className="testi-author">
                    <div className="testi-avatar">
                      <i className="fa-solid fa-user"></i>
                    </div>
                    <div className="testi-author-info">
                      <h4>{t.name}</h4>
                      <span>{t.role}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="carousel-dots-row">
              <span className="carousel-dot active"></span>
              <span className="carousel-dot"></span>
              <span className="carousel-dot"></span>
            </div>
          </div>
        </section>

        <section className="services-cta-card fade-in-section">
          <div className="services-cta-left">
            <div className="services-cta-icon-circle">
              <i className="fa-solid fa-rocket"></i>
            </div>
            <div className="services-cta-text">
              <h3>
                Let&apos;s Work <span className="pink">Together</span>
              </h3>
              <p>
                Have a project in mind? I&apos;m ready to help you build
                something amazing.
              </p>
            </div>
          </div>
          <div className="services-cta-actions">
            <Link to="/contact" className="services-cta-btn-pink">
              Let&apos;s Chat <i className="fa-solid fa-comments"></i>
            </Link>
            <a
              href="/portfolio/Beige Dark Gray Minimalist Web Developer Resume.pdf"
              download
              className="services-cta-btn-outline"
            >
              Download CV <i className="fa-solid fa-download"></i>
            </a>
          </div>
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
              <h3>What&apos;s Included:</h3>
              <ul>
                {active.included.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              {active.stack && (
                <>
                  <h3>Technologies Used:</h3>
                  <p>{active.stack}</p>
                </>
              )}
              <h3>Timeline:</h3>
              <p>{active.timeline}</p>
            </div>
          </>
        )}
      </Modal>
    </div>
  )
}
