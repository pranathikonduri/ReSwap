import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Navbar, Footer } from './components/Layout'
import ProtectedRoute from './components/ProtectedRoute'
import Home from './pages/Home'
import Explore from './pages/Explore'
import Product from './pages/Product'
import Upload from './pages/Upload'
import Dashboard from './pages/Dashboard'
import Wishlist from './pages/Wishlist'
import Messages from './pages/Messages'
import Admin from './pages/Admin'
import Sustainability from './pages/Sustainability'
import Auth from './pages/Auth'
import Cart from './pages/Cart'
import { useApp } from './context/AppContext'
import './App.css'

function App() {
  const { toast, currentUser } = useApp()
  return (
    <BrowserRouter>
      {currentUser && <Navbar />}
      {toast && <div className="toast">{toast}</div>}
      <Routes>
        <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
        <Route path="/explore" element={<ProtectedRoute><Explore /></ProtectedRoute>} />
        <Route path="/product/:id" element={<ProtectedRoute><Product /></ProtectedRoute>} />
        <Route path="/wishlist" element={<ProtectedRoute><Wishlist /></ProtectedRoute>} />
        <Route path="/cart" element={<ProtectedRoute><Cart /></ProtectedRoute>} />
        <Route path="/upload" element={<ProtectedRoute><Upload /></ProtectedRoute>} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/messages" element={<ProtectedRoute><Messages /></ProtectedRoute>} />
        <Route path="/admin" element={<ProtectedRoute><Admin /></ProtectedRoute>} />
        <Route path="/sustainability" element={<ProtectedRoute><Sustainability /></ProtectedRoute>} />
        <Route path="/auth" element={currentUser ? <Navigate to="/" replace /> : <Auth />} />
        <Route path="/login" element={currentUser ? <Navigate to="/" replace /> : <Auth />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      {currentUser && <Footer />}
    </BrowserRouter>
  )
}

export default App
