import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Blog from './pages/Blog'
import Dashboard from './pages/Dashboard'
import Analytics from './pages/Analytics'
import Wallets from './pages/Wallets'
import Loans from './pages/Loans'
import Profile from './pages/Profile'
import SignUp from './pages/SignUp'
import SignIn from './pages/SignIn'
import ForgotPassword from './pages/ForgotPassword'
import AuthService from './services/authService'
import './App.css'

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(null)

  useEffect(() => {
    const checkAuth = () => {
      const authenticated = AuthService.initializeAuth()
      setIsAuthenticated(authenticated)
    }
    checkAuth()
  }, [])

  if (isAuthenticated === null) {
    // Loading state
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-4">
            <span className="text-white font-bold text-xl">N</span>
          </div>
          <div className="text-gray-600">Loading...</div>
        </div>
      </div>
    )
  }

  return isAuthenticated ? children : <Navigate to="/signin" replace />
}

function AppContent() {
  const location = useLocation()
  const isHomePage = location.pathname === '/'
  const isAuthPage = ['/signin', '/signup', '/forgot-password'].includes(location.pathname)
  const isDashboardPage = location.pathname === '/dashboard'

  return (
    <div className="min-h-screen flex flex-col">
      {!isAuthPage && <Header />}
      <main className={`flex-grow ${isHomePage || isAuthPage ? '' : 'bg-gray-50'}`}>
        <Routes>
          {/* Home Page */}
          <Route path="/" element={<Home />} />
          
          {/* Public Pages */}
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/blog" element={<Blog />} />
          
          {/* Authentication Pages */}
          <Route path="/signup" element={<SignUp />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          
          {/* Dashboard - Protected Route */}
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <div className="container mx-auto px-4 py-8">
                <Dashboard />
              </div>
            </ProtectedRoute>
          } />
          
          {/* Analytics - Protected Route */}
          <Route path="/analytics" element={
            <ProtectedRoute>
              <div className="container mx-auto px-4 py-8">
                <Analytics />
              </div>
            </ProtectedRoute>
          } />
          
          {/* App Pages - Protected Routes */}
          <Route path="/wallets" element={
            <ProtectedRoute>
              <div className="container mx-auto px-4 py-8">
                <Wallets />
              </div>
            </ProtectedRoute>
          } />
          <Route path="/loans" element={
            <ProtectedRoute>
              <div className="container mx-auto px-4 py-8">
                <Loans />
              </div>
            </ProtectedRoute>
          } />
          <Route path="/profile" element={
            <ProtectedRoute>
              <div className="container mx-auto px-4 py-8">
                <Profile />
              </div>
            </ProtectedRoute>
          } />
        </Routes>
      </main>
      {!isAuthPage && <Footer />}
    </div>
  )
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  )
}

export default App