import { MotionConfig } from 'framer-motion'
import { lazy, Suspense, useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { BookingModal, StoryPreviewModal } from './components/InteractiveModal'
import Navbar from './components/Navbar'
import SiteFooter from './components/SiteFooter'
import HomePage from './pages/HomePage'

// Lazy-load inner pages so the initial Home Page load & Web Worker remain ultra-fast
const AboutPage = lazy(() => import('./pages/AboutPage'))
const ServicesOverviewPage = lazy(() => import('./pages/ServicesOverviewPage'))
const ServiceDetailPage = lazy(() => import('./pages/ServiceDetailPage'))
const AllergyTestingPage = lazy(() => import('./pages/AllergyTestingPage'))
const ArticlesPage = lazy(() => import('./pages/ArticlesPage'))
const ArticleDetailPage = lazy(() => import('./pages/ArticleDetailPage'))
const ContactPage = lazy(() => import('./pages/ContactPage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))

function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const id = hash.slice(1)
      // Allow lazy route paint before scrolling to hash target
      const timer = setTimeout(() => {
        const el = document.getElementById(id)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      }, 60)
      return () => clearTimeout(timer)
    }
    window.scrollTo({ top: 0, behavior: 'auto' })
    return undefined
  }, [pathname, hash])

  return null
}

function PageFallback() {
  return (
    <div className="flex min-h-[55vh] items-center justify-center bg-white">
      <div className="flex items-center gap-3 text-[13.5px] font-medium text-[#6C5E63]">
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#E8E0E3] border-t-[#991B2E]" />
        <span>Loading clinic page...</span>
      </div>
    </div>
  )
}

function ClinicShell() {
  const location = useLocation()
  const isHome = location.pathname === '/'

  const [bookingTopic, setBookingTopic] = useState(null)
  const [activeStory, setActiveStory] = useState(null)

  const openBooking = (topic) => setBookingTopic(topic || 'Appointment Enquiry')

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#171012]">
      <ScrollToTop />

      {/* Inner pages use the crisp sticky white Navbar; Home renders its own hero + floating Navbar */}
      {!isHome && <Navbar mode="sticky" onOpenBooking={openBooking} />}

      <div className="flex-1">
        <Suspense fallback={<PageFallback />}>
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  onOpenBooking={openBooking}
                  onOpenStory={setActiveStory}
                  modalOpen={Boolean(bookingTopic || activeStory)}
                />
              }
            />
            <Route path="/about" element={<AboutPage onOpenBooking={openBooking} />} />
            <Route path="/services" element={<ServicesOverviewPage onOpenBooking={openBooking} />} />
            <Route
              path="/services/:slug"
              element={<ServiceDetailPage onOpenBooking={openBooking} />}
            />
            <Route
              path="/allergy-testing"
              element={<AllergyTestingPage onOpenBooking={openBooking} />}
            />
            <Route path="/articles" element={<ArticlesPage onOpenBooking={openBooking} />} />
            <Route
              path="/articles/:slug"
              element={<ArticleDetailPage onOpenBooking={openBooking} />}
            />
            <Route path="/contact" element={<ContactPage onOpenBooking={openBooking} />} />
            <Route path="*" element={<NotFoundPage onOpenBooking={openBooking} />} />
          </Routes>
        </Suspense>
      </div>

      {/* Shared Executive Deep-Crimson Architectural Footer across all routes */}
      <SiteFooter onOpenBooking={openBooking} />

      {/* Global Interactive Enquiry & Story Modals accessible from every page */}
      <BookingModal
        isOpen={Boolean(bookingTopic)}
        initialTopic={bookingTopic}
        onClose={() => setBookingTopic(null)}
      />
      <StoryPreviewModal
        story={activeStory}
        onClose={() => setActiveStory(null)}
        onBook={openBooking}
      />
    </div>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ClinicShell />
      </BrowserRouter>
    </MotionConfig>
  )
}
