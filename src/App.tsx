import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Landing from './pages/Landing'
import Dashboard from './pages/Dashboard'
import TemplateSelection from './pages/TemplateSelection'
import Editor from './pages/Editor'
import Publish from './pages/Publish'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/new" element={<TemplateSelection />} />
        <Route path="/edit/:restaurantId" element={<Editor />} />
        <Route path="/publish/:restaurantId" element={<Publish />} />
      </Routes>
    </BrowserRouter>
  )
}
