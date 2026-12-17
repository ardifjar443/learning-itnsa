import { Routes, Route, Navigate } from 'react-router-dom'
import AppLayout from './components/AppLayout'
import Home from './pages/Home'
import Roadmap from './pages/Roadmap'
import { MaterialList, MaterialDetail } from './pages/Materials'
import { LabList, LabDetail } from './pages/Labs'

export default function App() {
  return (
    <AppLayout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/roadmap" element={<Roadmap />} />
        <Route path="/materi" element={<MaterialList />} />
        <Route path="/materi/:track/:slug" element={<MaterialDetail />} />
        <Route path="/lab" element={<LabList />} />
        <Route path="/lab/:slug" element={<LabDetail />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppLayout>
  )
}
