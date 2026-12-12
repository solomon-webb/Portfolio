import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Re-implements the `fade-in-section` IntersectionObserver reveal from the
 * original script.js. Re-runs on every route change so newly mounted
 * sections are observed.
 */
export default function useReveal() {
  const { pathname } = useLocation()

  useEffect(() => {
    const faders = document.querySelectorAll('.fade-in-section')
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('is-visible')
          obs.unobserve(entry.target)
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' },
    )

    faders.forEach((fader) => observer.observe(fader))
    return () => observer.disconnect()
  }, [pathname])
}
