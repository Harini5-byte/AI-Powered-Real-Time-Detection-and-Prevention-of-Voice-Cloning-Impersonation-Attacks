import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import AnalysisHistory from './pages/AnalysisHistory'
import AudioAnalysis from './pages/AudioAnalysis'
import Dashboard from './pages/Dashboard'
import HelpSupport from './pages/HelpSupport'
import Login from './pages/Login'
import Register from './pages/Register'
import Settings from './pages/Settings'
import UploadAudio from './pages/UploadAudio'
import UserProfile from './pages/UserProfile'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/upload" element={<UploadAudio />} />
        <Route path="/analysis" element={<AudioAnalysis />} />
        <Route path="/history" element={<AnalysisHistory />} />
        <Route path="/profile" element={<UserProfile />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/help" element={<HelpSupport />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
