import { useState } from 'react'
import './contact.css'

const pillars = [
  {
    icon: 'fa-solid fa-bolt',
    title: 'Quick Response',
    text: 'I usually reply within 24 hours.',
  },
  {
    icon: 'fa-solid fa-shield-halved',
    title: 'Professional',
    text: 'Clear communication and reliable service.',
  },
  {
    icon: 'fa-solid fa-handshake',
    title: 'Open to Opportunities',
    text: 'Freelance, full-time or collaborations.',
  },
]

const info = [
  {
    icon: 'fa-regular fa-envelope',
    title: 'Email',
    value: 'towolawisolomon0@gmail.com',
    href: 'mailto:towolawisolomon0@gmail.com',
  },
  {
    icon: 'fa-solid fa-phone',
    title: 'Phone',
    value: '+234 816 516 4319',
    href: 'tel:+2348165164319',
  },
  { icon: 'fa-solid fa-location-dot', title: 'Location', value: 'Lagos, Nigeria' },
  {
    icon: 'fa-regular fa-clock',
    title: 'Availability',
    value: 'Mon – Fri: 9AM – 6PM (WAT)',
  },
]

const socials = [
  {
    href: 'https://github.com/solomon-webb',
    icon: 'fa-brands fa-github',
    color: 'var(--github-icon-color)',
    title: 'GitHub',
    handle: '/solomon-dev',
  },
  {
    href: 'https://www.linkedin.com/in/towolawi-solomon-9096bb362',
    icon: 'fa-brands fa-linkedin',
    color: '#0a66c2',
    title: 'LinkedIn',
    handle: '/in/solomon-dev',
  },
  {
    href: 'https://twitter.com',
    icon: 'fa-brands fa-x-twitter',
    color: 'var(--text-main)',
    title: 'Twitter (X)',
    handle: '@solomon_dev',
  },
  {
    href: 'https://www.instagram.com/solovibedamilare?igsh=OTRkM2ozbnlkdWEw',
    icon: 'fa-brands fa-instagram',
    color: '#e1306c',
    title: 'Instagram',
    handle: '@solomon.dev_',
  },
  {
    href: 'https://wa.me/2348165164319?text=Hi%20Solomon%20Digital',
    icon: 'fa-brands fa-whatsapp',
    color: '#25d366',
    title: 'WhatsApp',
    handle: 'Chat with me',
  },
]

const faqs = [
  {
    q: 'What types of projects do you work on?',
    a: 'I specialize in building responsive websites, landing pages, and UI implementations using HTML, CSS and JavaScript.',
  },
  {
    q: "What's your pricing?",
    a: "My pricing depends on the scope and complexity of the project. Let's discuss your requirements and I'll give you a fair quote.",
  },
  {
    q: 'How long does a project usually take?',
    a: 'It depends on the project. A simple landing page may take 2–5 days, while larger projects can take longer.',
  },
  {
    q: 'Do you offer ongoing support?',
    a: 'Yes, I provide post-launch support and maintenance to ensure everything runs smoothly.',
  },
  {
    q: 'Do you work on existing projects?',
    a: 'Yes! I can help fix bugs, improve performance, or add new features to your existing website.',
  },
  {
    q: 'How can we get started?',
    a: "Just send me a message through the form or email me directly. I'd love to discuss your idea!",
  },
]

const emptyForm = { name: '', email: '', subject: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(emptyForm)
  const [openFaq, setOpenFaq] = useState(0)

  const update = (field) => (e) =>
    setForm((f) => ({ ...f, [field]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    const text = `Hi Solomon! My name is ${form.name} (${form.email}).%0A%0ASubject: ${form.subject}%0A%0AMessage: ${form.message}`
    window.open(`https://wa.me/2348165164319?text=${text}`, '_blank')
  }

  return (
    <div className="page-contact">
      <main className="contact-page-wrapper">
        <section className="contact-hero fade-in-section">
          <div className="contact-hero-left">
            <div className="contact-badge">
              <i className="fa-solid fa-paper-plane"></i> Get In Touch
            </div>
            <h1 className="contact-hero-title">
              Let&apos;s Work
              <span className="pink">Together</span>
            </h1>
            <p className="contact-hero-desc">
              Have a project in mind or want to discuss an opportunity? I&apos;d
              love to hear from you. Fill out the form or reach me directly using
              the contact details.
            </p>

            <div className="contact-hero-pillars">
              {pillars.map((p) => (
                <div className="pillar-item" key={p.title}>
                  <div className="pillar-icon">
                    <i className={p.icon}></i>
                  </div>
                  <div className="pillar-text">
                    <h4>{p.title}</h4>
                    <p>{p.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="contact-hero-visual">
            <div className="envelope-glow-back"></div>
            <div className="envelope-stage">
              <div className="envelope-body">
                <div className="letter-card">
                  <h4>Let&apos;s build something amazing together!</h4>
                  <span>— Solomon</span>
                </div>
              </div>
              <i className="fa-solid fa-paper-plane paper-plane-fly"></i>
            </div>
          </div>
        </section>

        <section className="contact-main-grid fade-in-section">
          <div className="contact-card">
            <div className="contact-card-header">
              <i className="fa-regular fa-user"></i> Contact Information
            </div>

            <div className="contact-info-list">
              {info.map((item) => (
                <div className="contact-info-item" key={item.title}>
                  <div className="info-icon-box">
                    <i className={item.icon}></i>
                  </div>
                  <div className="info-details">
                    <h5>{item.title}</h5>
                    {item.href ? (
                      <a href={item.href}>{item.value}</a>
                    ) : (
                      <p>{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <a
              href="/portfolio/Beige Dark Gray Minimalist Web Developer Resume.pdf"
              download
              className="download-cv-btn"
            >
              <i className="fa-solid fa-download"></i> Download CV
            </a>
          </div>

          <div className="contact-card">
            <div className="contact-card-header">
              <i className="fa-regular fa-comment-dots"></i> Send Me a Message
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-row-two">
                <div className="form-group">
                  <label htmlFor="senderName">Your Name</label>
                  <input
                    type="text"
                    id="senderName"
                    className="form-control"
                    placeholder="Enter your name"
                    value={form.name}
                    onChange={update('name')}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="senderEmail">Your Email</label>
                  <input
                    type="email"
                    id="senderEmail"
                    className="form-control"
                    placeholder="Enter your email"
                    value={form.email}
                    onChange={update('email')}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="senderSubject">Subject</label>
                <input
                  type="text"
                  id="senderSubject"
                  className="form-control"
                  placeholder="What's this about?"
                  value={form.subject}
                  onChange={update('subject')}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="senderMessage">Your Message</label>
                <textarea
                  id="senderMessage"
                  className="form-control"
                  placeholder="Tell me about your project or idea..."
                  value={form.message}
                  onChange={update('message')}
                  required
                ></textarea>
              </div>

              <div className="form-submit-row">
                <button type="submit" className="send-msg-btn">
                  <i className="fa-solid fa-paper-plane"></i> Send Message
                </button>
                <span className="assurance-note">
                  <i className="fa-regular fa-circle-check"></i> I&apos;ll get
                  back to you as soon as possible!
                </span>
              </div>
            </form>
          </div>
        </section>

        <section className="connect-section fade-in-section">
          <div className="connect-header">
            <i className="fa-solid fa-share-nodes"></i> Connect With Me
          </div>
          <p className="connect-sub">
            Let&apos;s connect on these platforms and stay updated.
          </p>

          <div className="social-five-grid">
            {socials.map((s) => (
              <a
                key={s.title}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="social-card-item"
              >
                <div className="social-card-icon">
                  <i className={s.icon} style={{ color: s.color }}></i>
                </div>
                <div className="social-card-text">
                  <h4>{s.title}</h4>
                  <span>{s.handle}</span>
                </div>
              </a>
            ))}
          </div>
        </section>

        <section className="faqs-quote-two-col fade-in-section">
          <div className="faqs-wrapper">
            <div className="faqs-top-row">
              <h3>Frequently Asked Questions</h3>
              <span>Need more info? Just send me a message</span>
            </div>

            <div className="faqs-grid">
              {faqs.map((f, i) => (
                <div
                  className={`faq-item-box${openFaq === i ? ' active' : ''}`}
                  key={f.q}
                  onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                >
                  <div className="faq-question">
                    <span>{f.q}</span>
                    <i className="fa-solid fa-chevron-down"></i>
                  </div>
                  <p className="faq-answer">{f.a}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="quote-inspire-card">
            <div className="quote-laptop-mini">
              <i className="fa-solid fa-laptop-code"></i>
              <span>&lt;developer.solomon /&gt;</span>
            </div>
            <div>
              <div className="quote-large-icon">
                <i className="fa-solid fa-quote-left"></i>
              </div>
              <h3>
                The best way to predict the future is to
                <span className="pink">build it.</span>
              </h3>
              <span className="quote-author">— Solomon</span>
            </div>
          </div>
        </section>

        <section className="contact-cta-card fade-in-section">
          <div className="contact-cta-left">
            <div className="contact-cta-icon-circle">
              <i className="fa-solid fa-paper-plane"></i>
            </div>
            <div className="contact-cta-text">
              <h3>Have a project in mind?</h3>
              <p>
                I&apos;m always excited to work on new ideas and help businesses
                grow with the web.
              </p>
            </div>
          </div>
          <div className="contact-cta-actions">
            <a
              href="https://wa.me/2348165164319?text=Hi%20Solomon%20Digital"
              target="_blank"
              rel="noreferrer"
              className="contact-cta-btn-pink"
            >
              Let&apos;s Chat <i className="fa-solid fa-comments"></i>
            </a>
            <a href="mailto:towolawisolomon0@gmail.com" className="contact-cta-btn-outline">
              Email Me <i className="fa-regular fa-envelope"></i>
            </a>
          </div>
        </section>

        <footer className="contact-footer-bar">
          <div>&copy; 2026 Solomon Digital. All rights reserved.</div>
          <div>
            <i
              className="fa-solid fa-heart"
              style={{ color: 'var(--primary-pink)' }}
            ></i>{' '}
            Built with passion by Solomon
          </div>
          <button
            className="scroll-top-btn"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            title="Scroll to top"
          >
            <i className="fa-solid fa-arrow-up"></i>
          </button>
        </footer>
      </main>
    </div>
  )
}
