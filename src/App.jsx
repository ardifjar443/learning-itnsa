import { lazy, Suspense } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import AppLayout from './components/AppLayout'

const Home = lazy(() => import('./pages/Home'))
const Roadmap = lazy(() => import('./pages/Roadmap'))
const MaterialList = lazy(() => import('./pages/Materials').then((page) => ({ default: page.MaterialList })))
const MaterialDetail = lazy(() => import('./pages/Materials').then((page) => ({ default: page.MaterialDetail })))
const LabList = lazy(() => import('./pages/Labs').then((page) => ({ default: page.LabList })))
const LabDetail = lazy(() => import('./pages/Labs').then((page) => ({ default: page.LabDetail })))
const SoalLks = lazy(() => import('./pages/SoalLks'))

export default function App() {
  return (
    <AppLayout>
      <Suspense fallback={<div className="shell page" role="status">Memuat halaman...</div>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/roadmap" element={<Roadmap />} />
          <Route path="/materi" element={<MaterialList />} />
          <Route path="/materi/:track/:slug" element={<MaterialDetail />} />
          <Route path="/lab" element={<LabList />} />
          <Route path="/lab/:slug" element={<LabDetail />} />
          <Route path="/soal" element={<SoalLks />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </AppLayout>
  )
}
