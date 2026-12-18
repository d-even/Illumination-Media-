import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router'
import { Layout } from './components/layout/Layout'
import Home from './pages/Home'

// Home loads with the first paint; other pages load when visited
const Events = lazy(() => import('./pages/Events'))
const Media = lazy(() => import('./pages/Media'))
const Studio = lazy(() => import('./pages/Studio'))
const Careers = lazy(() => import('./pages/Careers'))
const NotFound = lazy(() => import('./pages/NotFound'))

export default function App() {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          {/* The About page was retired; old links go to the Group story */}
          <Route path="about" element={<Navigate to="/#story" replace />} />
          <Route path="events" element={<Events />} />
          <Route path="media" element={<Media />} />
          <Route path="studio" element={<Studio />} />
          <Route path="careers" element={<Careers />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  )
}
