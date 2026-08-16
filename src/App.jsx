import { useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import HomePage from './pages/HomePage.jsx'
import PlaygroundPage from './pages/PlaygroundPage.jsx'
import PricingPage from './pages/PricingPage.jsx'
import ProjectsPage from './pages/ProjectsPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'

/* Scroll to top on every route change (and update the document title) */
const TITLES = {
  '/': 'WebTurner AI — Business Systems Studio',
  '/playground': 'Playground — WebTurner AI',
  '/pricing': 'Pricing — WebTurner AI',
}

function getTitle(pathname) {
  if (pathname.startsWith('/projects')) return 'Projects — WebTurner AI'
  return TITLES[pathname] ?? 'WebTurner AI — Business Systems Studio'
}

function RouteEffects() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
    document.title = getTitle(pathname)
  }, [pathname])
  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <RouteEffects />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/playground" element={<PlaygroundPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/projects" element={<Navigate to="/projects/mobile-apps" replace />} />
        <Route path="/projects/:category" element={<ProjectsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  )
}
