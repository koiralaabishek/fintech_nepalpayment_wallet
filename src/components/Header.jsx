import { Link, useLocation, useNavigate } from 'react-router-dom'
import { 
  Wallet, 
  CreditCard, 
  User, 
  Home, 
  Menu, 
  X, 
  Bell, 
  LogOut, 
  TrendingUp 
} from 'lucide-react'
import { useState, useEffect } from 'react'
import AuthService from '../services/authService'

const Header = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [currentUser, setCurrentUser] = useState(null)
  const [showUserMenu, setShowUserMenu] = useState(false)

  // Initialize authentication state
  useEffect(() => {
    const initAuth = () => {
      const authenticated = AuthService.initializeAuth()
      setIsLoggedIn(authenticated)
      if (authenticated) {
        setCurrentUser(AuthService.getCurrentUser())
      }
    }

    initAuth()
  }, [])

  // Handle logout
  const handleLogout = async () => {
    try {
      await AuthService.signOut()
      setIsLoggedIn(false)
      setCurrentUser(null)
      setShowUserMenu(false)
      navigate('/')
    } catch (error) {
      console.error('Logout failed:', error)
    }
  }

  // Navigation items based on authentication state
  const getNavItems = () => {
    if (isLoggedIn) {
      return [
        { path: '/dashboard', icon: Home, label: 'Dashboard' },
        { path: '/analytics', icon: TrendingUp, label: 'Analytics' },
        { path: '/wallets', icon: Wallet, label: 'Wallets' },
        { path: '/loans', icon: CreditCard, label: 'Loans' },
        { path: '/profile', icon: User, label: 'Profile' },
      ]
    } else {
      return [
        { path: '/', icon: Home, label: 'Home' },
        { path: '/about', icon: User, label: 'About' },
        { path: '/contact', icon: CreditCard, label: 'Contact' },
        { path: '/blog', icon: Wallet, label: 'Blog' },
      ]
    }
  }

  const navItems = getNavItems()

  // Get user initials for avatar
  const getUserInitials = () => {
    if (!currentUser?.full_name) return 'U'
    return currentUser.full_name
      .split(' ')
      .map(name => name[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  return (
    <header className="bg-white shadow-sm border-b sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-lg">N</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">NepalPay</h1>
              <p className="text-xs text-gray-500 -mt-1">Digital Finance</p>
            </div>
          </Link>
          
          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navItems.map(({ path, icon: Icon, label }) => (
              <Link
                key={path}
                to={path}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  location.pathname === path
                    ? 'text-blue-600 bg-blue-50 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                <Icon size={18} />
                <span>{label}</span>
              </Link>
            ))}
          </nav>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-4">
            {isLoggedIn ? (
              <>
                <button className="relative p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
                  <Bell size={20} />
                  <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
                </button>
                
                {/* User Menu */}
                <div className="relative">
                  <button
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-sm hover:shadow-lg transition-shadow"
                  >
                    {getUserInitials()}
                  </button>
                  
                  {showUserMenu && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border py-2 z-50">
                      <div className="px-4 py-2 border-b">
                        <p className="font-medium text-gray-900">{currentUser?.full_name}</p>
                        <p className="text-sm text-gray-500">{currentUser?.email || currentUser?.mobile}</p>
                      </div>
                      <Link
                        to="/profile"
                        onClick={() => setShowUserMenu(false)}
                        className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        <User size={16} className="mr-2" />
                        Profile
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                      >
                        <LogOut size={16} className="mr-2" />
                        Sign Out
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="hidden md:flex items-center space-x-3">
                <Link 
                  to="/signin" 
                  className="text-gray-600 hover:text-gray-900 font-medium transition-colors"
                >
                  Sign In
                </Link>
                <Link 
                  to="/signup" 
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
                >
                  Get Started
                </Link>
              </div>
            )}
            
            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t bg-white shadow-lg">
          <div className="container mx-auto px-4 py-4">
            <nav className="space-y-2">
              {navItems.map(({ path, icon: Icon, label }) => (
                <Link
                  key={path}
                  to={path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    location.pathname === path
                      ? 'text-blue-600 bg-blue-50'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  <Icon size={20} />
                  <span>{label}</span>
                </Link>
              ))}
              
              {!isLoggedIn && (
                <div className="pt-4 border-t space-y-2">
                  <Link 
                    to="/signin"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block w-full text-center py-3 text-gray-600 hover:text-gray-900 font-medium transition-colors"
                  >
                    Sign In
                  </Link>
                  <Link 
                    to="/signup"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block w-full text-center bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium transition-colors"
                  >
                    Get Started
                  </Link>
                </div>
              )}
              
              {isLoggedIn && (
                <div className="pt-4 border-t">
                  <button
                    onClick={() => {
                      handleLogout()
                      setMobileMenuOpen(false)
                    }}
                    className="flex items-center w-full px-4 py-3 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <LogOut size={16} className="mr-2" />
                    Sign Out
                  </button>
                </div>
              )}
            </nav>
          </div>
        </div>
      )}
    </header>
  )
}

export default Header