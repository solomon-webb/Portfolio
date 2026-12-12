import { Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'
import useReveal from '../hooks/useReveal.js'

export default function Layout() {
  const { pathname } = useLocation()
  useReveal()

  // Pages start at the top like the original multi-page site.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <>
      <Navbar />
      <Outlet />
      {/* The contact page has its own compact footer bar. */}
      {pathname !== '/contact' && <Footer />}
    </>
  )
}
