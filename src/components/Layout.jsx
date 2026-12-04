import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import AnnouncementBar from './AnnouncementBar.jsx'
import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'
import CursorFollower from './CursorFollower.jsx'
import ScrollProgress from './ScrollProgress.jsx'

export default function Layout() {
  const { pathname } = useLocation()
  useEffect(() => {
    // braces matter: scrollTo can return a Promise, and React would call it as a cleanup
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="flex min-h-screen flex-col">
      <ScrollProgress />
      <CursorFollower />
      <AnnouncementBar />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
