import { useState, useEffect } from 'react'
import { 
  ArrowRight, 
  Shield, 
  Zap, 
  Users, 
  TrendingUp, 
  CheckCircle, 
  Star,
  Play,
  Award,
  Globe,
  Smartphone,
  CreditCard
} from 'lucide-react'
import { Link } from 'react-router-dom'
import WalletService from '../services/walletService'
import LoanService from '../services/loanService'
import RealtimeService from '../services/realtimeService'
import NotificationService from '../services/notificationService'

const Home = () => {
  const [balance, setBalance] = useState(25000)
  const [isLoggedIn, setIsLoggedIn] = useState(false) // Mock login state
  const [stats, setStats] = useState({
    totalUsers: '50K+',
    totalTransactions: '1M+',
    totalLoansProcessed: '₹500Cr+',
    averageRating: '4.8'
  })

  // Initialize services and real-time connection
  useEffect(() => {
    initializeServices()
    loadDashboardData()
    
    // Connect to real-time service
    RealtimeService.connect()
    
    // Listen for real-time updates
    RealtimeService.on('transactionUpdate', (data) => {
      setBalance(prev => prev + (data.amount || 0))
    })

    RealtimeService.on('balanceUpdate', (data) => {
      setBalance(data.total_balance)
    })

    return () => {
      RealtimeService.disconnect()
    }
  }, [])

  // Initialize notification service (disabled for demo)
  const initializeServices = async () => {
    try {
      // Skip notification initialization in demo mode to avoid permission prompts
      console.log('Demo mode: Skipping notification initialization')
    } catch (error) {
      console.error('Failed to initialize services:', error)
    }
  }

  // Load dashboard data
  const loadDashboardData = async () => {
    try {
      const [wallets] = await Promise.all([
        WalletService.getConnectedWallets().catch(() => [])
      ])
      
      const totalBalance = wallets.reduce((sum, wallet) => sum + wallet.balance, 0)
      if (totalBalance > 0) {
        setBalance(totalBalance)
        setIsLoggedIn(true)
      }
    } catch (error) {
      console.error('Failed to load dashboard data:', error)
    }
  }

  // Non-authenticated users see the landing page

  // Landing page for non-logged in users
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 via-white to-purple-50 pt-20 pb-32">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                  Nepal's preferred
                  <span className="text-blue-600 block">FinTech Platform</span>
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed">
                  Seamlessly manage all your digital wallets, get instant loans, and make secure payments - all in one powerful platform designed for Nepal.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  to="/wallets" 
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-colors flex items-center justify-center space-x-2"
                >
                  <span>Get Started</span>
                  <ArrowRight size={20} />
                </Link>
                <button className="border-2 border-gray-300 hover:border-gray-400 text-gray-700 px-8 py-4 rounded-xl font-semibold text-lg transition-colors flex items-center justify-center space-x-2">
                  <Play size={20} />
                  <span>Watch Demo</span>
                </button>
              </div>

              {/* Trust Indicators */}
              <div className="flex items-center space-x-8 pt-8">
                <div className="flex items-center space-x-2">
                  <Shield className="text-green-500" size={24} />
                  <span className="text-sm font-medium text-gray-600">Bank-level Security</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Award className="text-blue-500" size={24} />
                  <span className="text-sm font-medium text-gray-600">NRB Compliant</span>
                </div>
              </div>
            </div>

            {/* Hero Image/Mockup */}
            <div className="relative">
              <div className="bg-white rounded-3xl shadow-2xl p-8 transform rotate-3 hover:rotate-0 transition-transform duration-300">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-gray-900">Total Balance</h3>
                    <div className="w-8 h-8 bg-blue-600 rounded-lg"></div>
                  </div>
                  <div className="text-3xl font-bold text-gray-900">NPR 45,250</div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-green-50 p-4 rounded-xl">
                      <div className="text-green-600 font-semibold">eSewa</div>
                      <div className="text-gray-900 font-bold">NPR 15,000</div>
                    </div>
                    <div className="bg-purple-50 p-4 rounded-xl">
                      <div className="text-purple-600 font-semibold">Khalti</div>
                      <div className="text-gray-900 font-bold">NPR 30,250</div>
                    </div>
                  </div>
                  <button className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold">
                    Get Instant Loan
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-blue-600 mb-2">{stats.totalUsers}</div>
              <div className="text-gray-600 font-medium">Active Users</div>
            </div>
            <div className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-green-600 mb-2">{stats.totalTransactions}</div>
              <div className="text-gray-600 font-medium">Transactions</div>
            </div>
            <div className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-purple-600 mb-2">{stats.totalLoansProcessed}</div>
              <div className="text-gray-600 font-medium">Loans Processed</div>
            </div>
            <div className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-orange-600 mb-2 flex items-center justify-center space-x-1">
                <Star className="text-yellow-400 fill-current" size={32} />
                <span>{stats.averageRating}</span>
              </div>
              <div className="text-gray-600 font-medium">User Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Everything you need for digital finance
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From wallet management to instant loans, we provide comprehensive financial services tailored for Nepal's digital economy.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <FeatureCard
              icon={<Smartphone className="text-blue-600" size={32} />}
              title="Multi-Wallet Management"
              description="Connect and manage all your digital wallets - eSewa, Khalti, IME Pay, and PrabhuPay in one place."
              features={['Real-time balance sync', 'Unified transaction history', 'Cross-wallet transfers']}
            />
            <FeatureCard
              icon={<Zap className="text-green-600" size={32} />}
              title="Instant Loans"
              description="Get loans from NPR 1,000 to 50,000 with competitive rates and instant approval."
              features={['5-minute approval', 'Flexible repayment', 'Low interest rates']}
            />
            <FeatureCard
              icon={<Shield className="text-purple-600" size={32} />}
              title="Bank-Level Security"
              description="Your money and data are protected with enterprise-grade security and encryption."
              features={['256-bit encryption', 'Two-factor authentication', 'Fraud monitoring']}
            />
          </div>
        </div>
      </section>

      {/* Supported Wallets */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Supported Digital Wallets
            </h2>
            <p className="text-xl text-gray-600">
              Connect with all major Nepali digital payment platforms
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <WalletCard name="eSewa" logo="🟢" description="Nepal's leading digital wallet" />
            <WalletCard name="Khalti" logo="🟣" description="Popular payment gateway" />
            <WalletCard name="IME Pay" logo="🔵" description="Bank-backed digital wallet" />
            <WalletCard name="PrabhuPay" logo="🟡" description="Remittance-focused wallet" />
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              How NepalPay Works
            </h2>
            <p className="text-xl text-gray-600">
              Get started in just 3 simple steps
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <StepCard
              step="01"
              title="Connect Your Wallets"
              description="Link all your digital wallets securely to our platform with just a few clicks."
            />
            <StepCard
              step="02"
              title="Manage & Transfer"
              description="View balances, make transfers, and pay bills across all your connected wallets."
            />
            <StepCard
              step="03"
              title="Get Instant Loans"
              description="Apply for loans with our smart eligibility system and get approved in minutes."
            />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">About NepalPay</h2>
              <div className="space-y-4 text-gray-600">
                <p className="text-lg">
                  NepalPay is Nepal's most comprehensive digital finance platform, designed specifically 
                  for the unique needs of Nepali consumers and businesses.
                </p>
                <p>
                  Founded in 2024, we recognized the fragmented nature of Nepal's digital payment 
                  ecosystem and set out to create a unified solution that brings together all major 
                  digital wallets, banking services, and lending options under one roof.
                </p>
                <p>
                  Our mission is to democratize financial services in Nepal by making them more 
                  accessible, affordable, and user-friendly for everyone.
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-6 mt-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">50K+</div>
                  <div className="text-sm text-gray-600">Happy Users</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">99.9%</div>
                  <div className="text-sm text-gray-600">Uptime</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600">24/7</div>
                  <div className="text-sm text-gray-600">Support</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-orange-600">4.8★</div>
                  <div className="text-sm text-gray-600">User Rating</div>
                </div>
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="bg-blue-50 p-6 rounded-xl">
                <h3 className="font-semibold text-blue-900 mb-3">🎯 Our Vision</h3>
                <p className="text-blue-800">
                  To become Nepal's leading digital finance ecosystem, empowering every Nepali 
                  with seamless access to financial services.
                </p>
              </div>
              <div className="bg-green-50 p-6 rounded-xl">
                <h3 className="font-semibold text-green-900 mb-3">🚀 Our Mission</h3>
                <p className="text-green-800">
                  Simplifying digital finance through innovation, security, and user-centric 
                  design while supporting Nepal's digital economy growth.
                </p>
              </div>
              <div className="bg-purple-50 p-6 rounded-xl">
                <h3 className="font-semibold text-purple-900 mb-3">💎 Our Values</h3>
                <p className="text-purple-800">
                  Trust, transparency, innovation, and customer-first approach guide 
                  everything we do at NepalPay.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section id="blog" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Latest from Our Blog</h2>
            <p className="text-xl text-gray-600">
              Stay updated with the latest fintech trends and tips
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <BlogCard
              title="Digital Wallet Security: Best Practices for Nepal"
              excerpt="Learn how to keep your digital wallets secure with these essential tips and tricks specifically for Nepali users."
              date="January 28, 2025"
              category="Security"
              image="🔒"
            />
            <BlogCard
              title="Understanding Credit Scores in Nepal"
              excerpt="A comprehensive guide to credit scores, how they work in Nepal, and how to improve yours for better loan terms."
              date="January 25, 2025"
              category="Finance"
              image="📊"
            />
            <BlogCard
              title="The Future of Digital Payments in Nepal"
              excerpt="Exploring upcoming trends and innovations that will shape Nepal's digital payment landscape in 2025 and beyond."
              date="January 22, 2025"
              category="Technology"
              image="🚀"
            />
          </div>

          <div className="text-center mt-12">
            <Link 
              to="/blog" 
              className="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold transition-colors"
            >
              View All Articles
              <ArrowRight size={20} className="ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Get in Touch</h2>
            <p className="text-xl text-gray-600">
              Have questions? We're here to help you succeed
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <span className="text-2xl">📍</span>
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">Address</div>
                      <div className="text-gray-600">Durbar Marg, Kathmandu 44600, Nepal</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                      <span className="text-2xl">📞</span>
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">Phone</div>
                      <div className="text-gray-600">+977-1-4567890</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                      <span className="text-2xl">✉️</span>
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">Email</div>
                      <div className="text-gray-600">support@nepalpay.com</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                      <span className="text-2xl">🕒</span>
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">Business Hours</div>
                      <div className="text-gray-600">Sunday - Friday: 10:00 AM - 6:00 PM</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 p-6 rounded-xl">
                <h4 className="font-semibold text-blue-900 mb-3">💬 Live Chat Support</h4>
                <p className="text-blue-800 mb-4">
                  Get instant help from our support team through live chat, available 24/7.
                </p>
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors">
                  Start Live Chat
                </button>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-gray-50 p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Send us a Message</h3>
              <form className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Your first name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Your last name"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input 
                    type="email" 
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="your.email@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                  <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option>General Inquiry</option>
                    <option>Technical Support</option>
                    <option>Account Issues</option>
                    <option>Partnership</option>
                    <option>Feedback</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                  <textarea 
                    rows="4"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Tell us how we can help you..."
                  ></textarea>
                </div>
                <button 
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-4xl lg:text-5xl font-bold text-white">
              Ready to transform your digital finance experience?
            </h2>
            <p className="text-xl text-blue-100">
              Join thousands of Nepalis who trust NepalPay for their digital financial needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/signup" 
                className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-xl font-semibold text-lg transition-colors"
              >
                Start Free Today
              </Link>
              <Link 
                to="/signin" 
                className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 rounded-xl font-semibold text-lg transition-colors"
              >
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

// Feature Card Component
const FeatureCard = ({ icon, title, description, features }) => (
  <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
    <div className="mb-6">{icon}</div>
    <h3 className="text-xl font-bold text-gray-900 mb-4">{title}</h3>
    <p className="text-gray-600 mb-6">{description}</p>
    <ul className="space-y-2">
      {features.map((feature, index) => (
        <li key={index} className="flex items-center space-x-2 text-sm text-gray-600">
          <CheckCircle className="text-green-500" size={16} />
          <span>{feature}</span>
        </li>
      ))}
    </ul>
  </div>
)

// Wallet Card Component
const WalletCard = ({ name, logo, description }) => (
  <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow text-center">
    <div className="text-4xl mb-4">{logo}</div>
    <h3 className="text-lg font-semibold text-gray-900 mb-2">{name}</h3>
    <p className="text-sm text-gray-600">{description}</p>
  </div>
)

// Step Card Component
const StepCard = ({ step, title, description }) => (
  <div className="text-center">
    <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-6">
      {step}
    </div>
    <h3 className="text-xl font-bold text-gray-900 mb-4">{title}</h3>
    <p className="text-gray-600">{description}</p>
  </div>
)

// Blog Card Component
const BlogCard = ({ title, excerpt, date, category, image }) => (
  <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow overflow-hidden">
    <div className="p-6">
      <div className="text-4xl mb-4 text-center">{image}</div>
      <div className="flex items-center justify-between mb-3">
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
          {category}
        </span>
        <span className="text-sm text-gray-500">{date}</span>
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
      <p className="text-gray-600 mb-4">{excerpt}</p>
      <Link 
        to="/blog" 
        className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium"
      >
        Read More
        <ArrowRight size={16} className="ml-1" />
      </Link>
    </div>
  </div>
)

// Logged In Dashboard Component
const LoggedInDashboard = ({ balance }) => {
  const quickActions = [
    { title: 'Send Money', path: '/wallets', color: 'bg-blue-500', icon: <ArrowRight size={20} /> },
    { title: 'Request Loan', path: '/loans', color: 'bg-green-500', icon: <CreditCard size={20} /> },
    { title: 'Pay Bills', path: '/wallets', color: 'bg-purple-500', icon: <Globe size={20} /> },
    { title: 'Top Up', path: '/wallets', color: 'bg-orange-500', icon: <TrendingUp size={20} /> }
  ]

  const recentTransactions = [
    { type: 'Payment', amount: -500, to: 'eSewa Merchant', time: '2 hours ago' },
    { type: 'Received', amount: 2000, to: 'From Khalti', time: '1 day ago' },
    { type: 'Loan', amount: 10000, to: 'Personal Loan', time: '3 days ago' }
  ]

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-2xl font-bold mb-2">Welcome back!</h2>
            <p className="text-blue-100 mb-4">Here's your financial overview</p>
            <div className="text-4xl font-bold">NPR {balance.toLocaleString()}</div>
            <p className="text-blue-200 text-sm">Total Available Balance</p>
          </div>
          <div className="text-right">
            <Link to="/loans" className="inline-flex items-center bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-colors">
              Get Loan <ArrowRight size={16} className="ml-2" />
            </Link>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {quickActions.map((action, index) => (
          <Link
            key={index}
            to={action.path}
            className={`${action.color} text-white p-6 rounded-xl hover:opacity-90 transition-opacity group`}
          >
            <div className="flex items-center justify-between mb-4">
              {action.icon}
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </div>
            <div className="font-semibold text-lg">{action.title}</div>
          </Link>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Recent Transactions */}
        <div className="card">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">Recent Transactions</h3>
          <div className="space-y-4">
            {recentTransactions.map((transaction, index) => (
              <div key={index} className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                <div>
                  <div className="font-medium text-gray-900">{transaction.type}</div>
                  <div className="text-sm text-gray-500">{transaction.to}</div>
                </div>
                <div className="text-right">
                  <div className={`font-semibold ${transaction.amount > 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {transaction.amount > 0 ? '+' : ''}NPR {Math.abs(transaction.amount).toLocaleString()}
                  </div>
                  <div className="text-sm text-gray-500">{transaction.time}</div>
                </div>
              </div>
            ))}
          </div>
          <Link to="/wallets" className="block text-center text-blue-600 hover:text-blue-700 font-medium mt-4">
            View All Transactions
          </Link>
        </div>

        {/* Quick Stats */}
        <div className="card">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">Account Overview</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-4 bg-green-50 rounded-lg">
              <div>
                <div className="text-sm text-gray-600">Connected Wallets</div>
                <div className="text-2xl font-bold text-green-600">3</div>
              </div>
              <div className="text-green-600">
                <Users size={32} />
              </div>
            </div>
            <div className="flex justify-between items-center p-4 bg-blue-50 rounded-lg">
              <div>
                <div className="text-sm text-gray-600">Active Loans</div>
                <div className="text-2xl font-bold text-blue-600">1</div>
              </div>
              <div className="text-blue-600">
                <CreditCard size={32} />
              </div>
            </div>
            <div className="flex justify-between items-center p-4 bg-purple-50 rounded-lg">
              <div>
                <div className="text-sm text-gray-600">Credit Score</div>
                <div className="text-2xl font-bold text-purple-600">750</div>
              </div>
              <div className="text-purple-600">
                <TrendingUp size={32} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home