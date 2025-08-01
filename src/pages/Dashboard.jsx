import { useState, useEffect } from 'react'
import { ArrowRight, TrendingUp, Users, CreditCard, Wallet, Bell, RefreshCw } from 'lucide-react'
import { Link } from 'react-router-dom'
import WalletService from '../services/walletService'
import LoanService from '../services/loanService'
import RealtimeService from '../services/realtimeService'
import NotificationService from '../services/notificationService'
import AuthService from '../services/authService'

const Dashboard = () => {
  const [user, setUser] = useState(null)
  const [balance, setBalance] = useState(25000)
  const [wallets, setWallets] = useState([])
  const [activeLoans, setActiveLoans] = useState([])
  const [recentTransactions, setRecentTransactions] = useState([])
  const [loading, setLoading] = useState(false)
  const [notifications, setNotifications] = useState([])

  // Initialize dashboard data
  useEffect(() => {
    initializeDashboard()
    loadDashboardData()
    
    // Connect to real-time service
    RealtimeService.connect()
    
    // Listen for real-time updates
    RealtimeService.on('transactionUpdate', (data) => {
      setRecentTransactions(prev => [data, ...prev.slice(0, 4)])
      setBalance(prev => prev + (data.amount || 0))
    })

    RealtimeService.on('balanceUpdate', (data) => {
      setBalance(data.total_balance)
    })

    return () => {
      RealtimeService.disconnect()
    }
  }, [])

  // Initialize user and services
  const initializeDashboard = () => {
    const currentUser = AuthService.getCurrentUser()
    setUser(currentUser)
  }

  // Load dashboard data
  const loadDashboardData = async () => {
    setLoading(true)
    try {
      const [walletsData, loansData] = await Promise.all([
        WalletService.getConnectedWallets().catch(() => []),
        LoanService.getActiveLoans().catch(() => [])
      ])
      
      // Set wallets data
      if (walletsData.length > 0) {
        setWallets(walletsData)
        const totalBalance = walletsData.reduce((sum, wallet) => sum + wallet.balance, 0)
        setBalance(totalBalance)
      } else {
        // Mock data for demo
        setWallets([
          { id: 'esewa', name: 'eSewa', balance: 15000, logo: '🟢', connected: true },
          { id: 'khalti', name: 'Khalti', balance: 8500, logo: '🟣', connected: true },
          { id: 'imepay', name: 'IME Pay', balance: 1500, logo: '🔵', connected: false }
        ])
      }
      
      // Set loans data
      if (loansData.length > 0) {
        setActiveLoans(loansData)
      } else {
        // Mock data for demo
        setActiveLoans([
          { id: 1, amount: 15000, remaining: 12000, dueDate: '2025-08-15', status: 'active' }
        ])
      }

      // Mock recent transactions
      setRecentTransactions([
        { id: 1, type: 'Payment', amount: -500, to: 'eSewa Merchant', time: '2 hours ago', status: 'completed' },
        { id: 2, type: 'Received', amount: 2000, to: 'From Khalti', time: '1 day ago', status: 'completed' },
        { id: 3, type: 'Loan', amount: 10000, to: 'Personal Loan', time: '3 days ago', status: 'completed' }
      ])

    } catch (error) {
      console.error('Failed to load dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  // Quick actions
  const quickActions = [
    { title: 'Send Money', path: '/wallets', color: 'bg-blue-500', icon: <ArrowRight size={20} /> },
    { title: 'Request Loan', path: '/loans', color: 'bg-green-500', icon: <CreditCard size={20} /> },
    { title: 'Pay Bills', path: '/wallets', color: 'bg-purple-500', icon: <Wallet size={20} /> },
    { title: 'Top Up', path: '/wallets', color: 'bg-orange-500', icon: <TrendingUp size={20} /> }
  ]

  // Get greeting based on time
  const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return 'Good Morning'
    if (hour < 17) return 'Good Afternoon'
    return 'Good Evening'
  }

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-2xl font-bold mb-2">
              {getGreeting()}, {user?.full_name?.split(' ')[0] || 'User'}!
            </h2>
            <p className="text-blue-100 mb-4">Here's your financial overview</p>
            <div className="text-4xl font-bold">NPR {balance.toLocaleString()}</div>
            <p className="text-blue-200 text-sm">Total Available Balance</p>
          </div>
          <div className="text-right">
            <button 
              onClick={loadDashboardData}
              disabled={loading}
              className="bg-white/20 hover:bg-white/30 p-3 rounded-xl transition-colors disabled:opacity-50 mb-4"
            >
              <RefreshCw size={20} className={loading ? 'animate-spin' : ''} />
            </button>
            <Link to="/loans" className="block bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-colors">
              Get Instant Loan <ArrowRight size={16} className="inline ml-2" />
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

      {/* Dashboard Cards */}
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Connected Wallets Summary */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-gray-900">Connected Wallets</h3>
            <Link to="/wallets" className="text-blue-600 hover:text-blue-700 font-medium text-sm">
              View All
            </Link>
          </div>
          <div className="space-y-4">
            {wallets.slice(0, 3).map((wallet) => (
              <div key={wallet.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <span className="text-xl">{wallet.logo}</span>
                  <div>
                    <div className="font-medium text-gray-900">{wallet.name}</div>
                    <div className="text-sm text-gray-500">
                      {wallet.connected ? 'Connected' : 'Not Connected'}
                    </div>
                  </div>
                </div>
                {wallet.connected && (
                  <div className="text-right">
                    <div className="font-semibold text-gray-900">
                      NPR {wallet.balance.toLocaleString()}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Active Loans */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-gray-900">Active Loans</h3>
            <Link to="/loans" className="text-blue-600 hover:text-blue-700 font-medium text-sm">
              View All
            </Link>
          </div>
          {activeLoans.length > 0 ? (
            <div className="space-y-4">
              {activeLoans.slice(0, 2).map((loan) => (
                <div key={loan.id} className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <div className="flex justify-between items-start mb-2">
                    <div className="font-semibold text-gray-900">
                      NPR {loan.amount.toLocaleString()}
                    </div>
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                      Active
                    </span>
                  </div>
                  <div className="text-sm text-gray-600 mb-2">Due: {loan.dueDate}</div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-yellow-500 h-2 rounded-full"
                      style={{ width: `${100 - (loan.remaining / loan.amount) * 100}%` }}
                    ></div>
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    NPR {loan.remaining.toLocaleString()} remaining
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <CreditCard className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 mb-4">No active loans</p>
              <Link to="/loans" className="btn-primary text-sm">
                Apply for Loan
              </Link>
            </div>
          )}
        </div>

        {/* Account Stats */}
        <div className="card">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">Account Overview</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-4 bg-green-50 rounded-lg">
              <div>
                <div className="text-sm text-gray-600">Connected Wallets</div>
                <div className="text-2xl font-bold text-green-600">
                  {wallets.filter(w => w.connected).length}
                </div>
              </div>
              <div className="text-green-600">
                <Wallet size={32} />
              </div>
            </div>
            <div className="flex justify-between items-center p-4 bg-blue-50 rounded-lg">
              <div>
                <div className="text-sm text-gray-600">Total Transactions</div>
                <div className="text-2xl font-bold text-blue-600">
                  {recentTransactions.length + 47}
                </div>
              </div>
              <div className="text-blue-600">
                <TrendingUp size={32} />
              </div>
            </div>
            <div className="flex justify-between items-center p-4 bg-purple-50 rounded-lg">
              <div>
                <div className="text-sm text-gray-600">Credit Score</div>
                <div className="text-2xl font-bold text-purple-600">750</div>
              </div>
              <div className="text-purple-600">
                <Users size={32} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-gray-900">Recent Activity</h3>
          <Link to="/wallets" className="text-blue-600 hover:text-blue-700 font-medium text-sm">
            View All Transactions
          </Link>
        </div>
        <div className="space-y-4">
          {recentTransactions.map((transaction) => (
            <div key={transaction.id} className="flex justify-between items-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <div className="flex items-center space-x-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  transaction.amount > 0 ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                }`}>
                  {transaction.amount > 0 ? '+' : '-'}
                </div>
                <div>
                  <div className="font-medium text-gray-900">{transaction.type}</div>
                  <div className="text-sm text-gray-500">{transaction.to}</div>
                </div>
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
      </div>

      {/* Quick Tips */}
      <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6">
        <div className="flex items-start space-x-4">
          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
            <Bell className="text-white" size={20} />
          </div>
          <div>
            <h4 className="font-semibold text-blue-900 mb-2">💡 Pro Tip</h4>
            <p className="text-blue-800 text-sm">
              Connect all your digital wallets to get a unified view of your finances and enable seamless cross-platform transfers. 
              You can also set up automatic bill payments to never miss a due date!
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard