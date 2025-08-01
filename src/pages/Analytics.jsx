import { useState, useEffect } from 'react'
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Users, 
  CreditCard, 
  PieChart,
  BarChart3,
  Calendar,
  Download,
  Filter,
  RefreshCw,
  Eye,
  Target,
  Zap
} from 'lucide-react'
import CreditScoringService from '../services/creditScoringService'
import WalletService from '../services/walletService'
import LoanService from '../services/loanService'

const Analytics = () => {
  const [loading, setLoading] = useState(false)
  const [timeRange, setTimeRange] = useState('30d')
  const [selectedMetric, setSelectedMetric] = useState('overview')
  const [analyticsData, setAnalyticsData] = useState({
    overview: {
      totalBalance: 125000,
      monthlyIncome: 45000,
      monthlyExpenses: 38000,
      savingsRate: 15.6,
      creditScore: 742,
      creditTrend: 'up'
    },
    spending: {
      categories: [
        { name: 'Food & Dining', amount: 12000, percentage: 31.6, color: '#3B82F6' },
        { name: 'Transportation', amount: 8500, percentage: 22.4, color: '#10B981' },
        { name: 'Shopping', amount: 6200, percentage: 16.3, color: '#F59E0B' },
        { name: 'Bills & Utilities', amount: 5800, percentage: 15.3, color: '#EF4444' },
        { name: 'Entertainment', amount: 3200, percentage: 8.4, color: '#8B5CF6' },
        { name: 'Others', amount: 2300, percentage: 6.1, color: '#6B7280' }
      ],
      trends: {
        thisMonth: 38000,
        lastMonth: 35500,
        change: 7.0
      }
    },
    income: {
      sources: [
        { name: 'Salary', amount: 35000, percentage: 77.8, color: '#10B981' },
        { name: 'Freelance', amount: 7000, percentage: 15.6, color: '#3B82F6' },
        { name: 'Investments', amount: 2000, percentage: 4.4, color: '#F59E0B' },
        { name: 'Others', amount: 1000, percentage: 2.2, color: '#6B7280' }
      ],
      trends: {
        thisMonth: 45000,
        lastMonth: 42000,
        change: 7.1
      }
    },
    goals: [
      { name: 'Emergency Fund', target: 150000, current: 85000, progress: 56.7, color: '#10B981' },
      { name: 'Vacation', target: 50000, current: 32000, progress: 64.0, color: '#3B82F6' },
      { name: 'New Phone', target: 80000, current: 65000, progress: 81.3, color: '#F59E0B' }
    ],
    creditAnalysis: {
      score: 742,
      factors: [
        { name: 'Payment History', score: 85, impact: 'high', status: 'good' },
        { name: 'Credit Utilization', score: 72, impact: 'high', status: 'fair' },
        { name: 'Length of History', score: 68, impact: 'medium', status: 'fair' },
        { name: 'Credit Mix', score: 78, impact: 'medium', status: 'good' },
        { name: 'New Credit', score: 82, impact: 'low', status: 'good' }
      ],
      recommendations: [
        'Keep credit utilization below 30% to improve score',
        'Consider diversifying your credit mix',
        'Continue making on-time payments'
      ]
    }
  })

  useEffect(() => {
    loadAnalyticsData()
  }, [timeRange])

  const loadAnalyticsData = async () => {
    setLoading(true)
    try {
      // Load real analytics data
      const [creditScore, walletData, loanData] = await Promise.all([
        CreditScoringService.getRealTimeCreditScore('current_user').catch(() => null),
        WalletService.getConnectedWallets().catch(() => []),
        LoanService.getActiveLoans().catch(() => [])
      ])

      // Update analytics with real data if available
      if (creditScore) {
        setAnalyticsData(prev => ({
          ...prev,
          overview: {
            ...prev.overview,
            creditScore: creditScore.score
          },
          creditAnalysis: creditScore
        }))
      }

    } catch (error) {
      console.error('Failed to load analytics data:', error)
    } finally {
      setLoading(false)
    }
  }

  const timeRanges = [
    { value: '7d', label: '7 Days' },
    { value: '30d', label: '30 Days' },
    { value: '90d', label: '3 Months' },
    { value: '1y', label: '1 Year' }
  ]

  const metrics = [
    { value: 'overview', label: 'Overview', icon: Eye },
    { value: 'spending', label: 'Spending', icon: TrendingDown },
    { value: 'income', label: 'Income', icon: TrendingUp },
    { value: 'goals', label: 'Goals', icon: Target },
    { value: 'credit', label: 'Credit Analysis', icon: CreditCard }
  ]

  const getStatusColor = (status) => {
    switch (status) {
      case 'good': return 'text-green-600 bg-green-100'
      case 'fair': return 'text-yellow-600 bg-yellow-100'
      case 'poor': return 'text-red-600 bg-red-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getImpactColor = (impact) => {
    switch (impact) {
      case 'high': return 'text-red-600'
      case 'medium': return 'text-yellow-600'
      case 'low': return 'text-green-600'
      default: return 'text-gray-600'
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center space-y-4 lg:space-y-0">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Analytics Dashboard</h1>
          <p className="text-gray-600 mt-1">Comprehensive insights into your financial health</p>
        </div>
        
        <div className="flex items-center space-x-4">
          {/* Time Range Selector */}
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {timeRanges.map(range => (
              <option key={range.value} value={range.value}>{range.label}</option>
            ))}
          </select>
          
          {/* Refresh Button */}
          <button
            onClick={loadAnalyticsData}
            disabled={loading}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors disabled:opacity-50"
          >
            <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
            <span>Refresh</span>
          </button>
          
          {/* Export Button */}
          <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 hover:bg-gray-50 rounded-lg transition-colors">
            <Download size={16} />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Metric Selector */}
      <div className="flex flex-wrap gap-2">
        {metrics.map(metric => (
          <button
            key={metric.value}
            onClick={() => setSelectedMetric(metric.value)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-colors ${
              selectedMetric === metric.value
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <metric.icon size={16} />
            <span>{metric.label}</span>
          </button>
        ))}
      </div>

      {/* Overview Dashboard */}
      {selectedMetric === 'overview' && (
        <div className="space-y-8">
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="card">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <DollarSign className="text-blue-600" size={24} />
                </div>
                <span className="text-green-600 text-sm font-medium">+12.5%</span>
              </div>
              <div className="text-2xl font-bold text-gray-900 mb-1">
                NPR {analyticsData.overview.totalBalance.toLocaleString()}
              </div>
              <div className="text-gray-600 text-sm">Total Balance</div>
            </div>

            <div className="card">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <TrendingUp className="text-green-600" size={24} />
                </div>
                <span className="text-green-600 text-sm font-medium">+7.1%</span>
              </div>
              <div className="text-2xl font-bold text-gray-900 mb-1">
                NPR {analyticsData.overview.monthlyIncome.toLocaleString()}
              </div>
              <div className="text-gray-600 text-sm">Monthly Income</div>
            </div>

            <div className="card">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                  <TrendingDown className="text-red-600" size={24} />
                </div>
                <span className="text-red-600 text-sm font-medium">+7.0%</span>
              </div>
              <div className="text-2xl font-bold text-gray-900 mb-1">
                NPR {analyticsData.overview.monthlyExpenses.toLocaleString()}
              </div>
              <div className="text-gray-600 text-sm">Monthly Expenses</div>
            </div>

            <div className="card">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <CreditCard className="text-purple-600" size={24} />
                </div>
                <div className="flex items-center">
                  {analyticsData.overview.creditTrend === 'up' ? (
                    <TrendingUp className="text-green-600" size={16} />
                  ) : (
                    <TrendingDown className="text-red-600" size={16} />
                  )}
                </div>
              </div>
              <div className="text-2xl font-bold text-gray-900 mb-1">
                {analyticsData.overview.creditScore}
              </div>
              <div className="text-gray-600 text-sm">Credit Score</div>
            </div>
          </div>

          {/* Charts Row */}
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Spending Breakdown */}
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Spending Breakdown</h3>
              <div className="space-y-4">
                {analyticsData.spending.categories.slice(0, 5).map((category, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div 
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: category.color }}
                      ></div>
                      <span className="text-gray-700">{category.name}</span>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-gray-900">
                        NPR {category.amount.toLocaleString()}
                      </div>
                      <div className="text-sm text-gray-500">{category.percentage}%</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Income Sources */}
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Income Sources</h3>
              <div className="space-y-4">
                {analyticsData.income.sources.map((source, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div 
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: source.color }}
                      ></div>
                      <span className="text-gray-700">{source.name}</span>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-gray-900">
                        NPR {source.amount.toLocaleString()}
                      </div>
                      <div className="text-sm text-gray-500">{source.percentage}%</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Financial Goals */}
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Financial Goals Progress</h3>
            <div className="space-y-6">
              {analyticsData.goals.map((goal, index) => (
                <div key={index}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium text-gray-900">{goal.name}</span>
                    <span className="text-sm text-gray-600">
                      NPR {goal.current.toLocaleString()} / NPR {goal.target.toLocaleString()}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className="h-3 rounded-full transition-all duration-300"
                      style={{ 
                        width: `${goal.progress}%`,
                        backgroundColor: goal.color
                      }}
                    ></div>
                  </div>
                  <div className="text-right mt-1">
                    <span className="text-sm font-medium" style={{ color: goal.color }}>
                      {goal.progress.toFixed(1)}% Complete
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Credit Analysis */}
      {selectedMetric === 'credit' && (
        <div className="space-y-8">
          {/* Credit Score Overview */}
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1">
              <div className="card text-center">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Credit Score</h3>
                <div className="relative w-32 h-32 mx-auto mb-6">
                  <div className="w-32 h-32 rounded-full border-8 border-gray-200 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-gray-900">
                        {analyticsData.creditAnalysis.score}
                      </div>
                      <div className="text-sm text-gray-600">Excellent</div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-center space-x-2 text-green-600">
                  <TrendingUp size={16} />
                  <span className="text-sm font-medium">+15 points this month</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-2">
              <div className="card">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Credit Factors</h3>
                <div className="space-y-4">
                  {analyticsData.creditAnalysis.factors.map((factor, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-medium text-gray-900">{factor.name}</span>
                          <div className="flex items-center space-x-2">
                            <span className={`text-xs px-2 py-1 rounded-full font-medium ${getStatusColor(factor.status)}`}>
                              {factor.status}
                            </span>
                            <span className={`text-xs font-medium ${getImpactColor(factor.impact)}`}>
                              {factor.impact} impact
                            </span>
                          </div>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-blue-600 h-2 rounded-full"
                            style={{ width: `${factor.score}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* AI Recommendations */}
          <div className="card">
            <div className="flex items-center space-x-2 mb-6">
              <Zap className="text-blue-600" size={24} />
              <h3 className="text-lg font-semibold text-gray-900">AI-Powered Recommendations</h3>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {analyticsData.creditAnalysis.recommendations.map((recommendation, index) => (
                <div key={index} className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-white text-xs font-bold">{index + 1}</span>
                    </div>
                    <p className="text-blue-800 text-sm">{recommendation}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Spending Analysis */}
      {selectedMetric === 'spending' && (
        <div className="space-y-8">
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Spending Categories</h3>
              <div className="space-y-4">
                {analyticsData.spending.categories.map((category, index) => (
                  <div key={index} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors">
                    <div className="flex items-center space-x-3">
                      <div 
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: category.color }}
                      ></div>
                      <span className="font-medium text-gray-900">{category.name}</span>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-gray-900">
                        NPR {category.amount.toLocaleString()}
                      </div>
                      <div className="text-sm text-gray-500">{category.percentage}%</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Spending Trends</h3>
              <div className="space-y-6">
                <div className="flex items-center justify-between p-4 bg-red-50 rounded-lg">
                  <div>
                    <div className="font-semibold text-gray-900">This Month</div>
                    <div className="text-2xl font-bold text-red-600">
                      NPR {analyticsData.spending.trends.thisMonth.toLocaleString()}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center text-red-600">
                      <TrendingUp size={16} className="mr-1" />
                      <span className="font-medium">+{analyticsData.spending.trends.change}%</span>
                    </div>
                    <div className="text-sm text-gray-600">vs last month</div>
                  </div>
                </div>

                <div className="p-4 bg-gray-50 rounded-lg">
                  <div className="font-semibold text-gray-900 mb-2">Last Month</div>
                  <div className="text-xl font-bold text-gray-700">
                    NPR {analyticsData.spending.trends.lastMonth.toLocaleString()}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Income Analysis */}
      {selectedMetric === 'income' && (
        <div className="space-y-8">
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Income Sources</h3>
              <div className="space-y-4">
                {analyticsData.income.sources.map((source, index) => (
                  <div key={index} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors">
                    <div className="flex items-center space-x-3">
                      <div 
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: source.color }}
                      ></div>
                      <span className="font-medium text-gray-900">{source.name}</span>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-gray-900">
                        NPR {source.amount.toLocaleString()}
                      </div>
                      <div className="text-sm text-gray-500">{source.percentage}%</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Income Trends</h3>
              <div className="space-y-6">
                <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                  <div>
                    <div className="font-semibold text-gray-900">This Month</div>
                    <div className="text-2xl font-bold text-green-600">
                      NPR {analyticsData.income.trends.thisMonth.toLocaleString()}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center text-green-600">
                      <TrendingUp size={16} className="mr-1" />
                      <span className="font-medium">+{analyticsData.income.trends.change}%</span>
                    </div>
                    <div className="text-sm text-gray-600">vs last month</div>
                  </div>
                </div>

                <div className="p-4 bg-gray-50 rounded-lg">
                  <div className="font-semibold text-gray-900 mb-2">Last Month</div>
                  <div className="text-xl font-bold text-gray-700">
                    NPR {analyticsData.income.trends.lastMonth.toLocaleString()}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Goals Tracking */}
      {selectedMetric === 'goals' && (
        <div className="space-y-8">
          <div className="grid lg:grid-cols-2 gap-8">
            {analyticsData.goals.map((goal, index) => (
              <div key={index} className="card">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-gray-900">{goal.name}</h3>
                  <span className="text-sm font-medium" style={{ color: goal.color }}>
                    {goal.progress.toFixed(1)}% Complete
                  </span>
                </div>
                
                <div className="mb-6">
                  <div className="flex justify-between text-sm text-gray-600 mb-2">
                    <span>Current: NPR {goal.current.toLocaleString()}</span>
                    <span>Target: NPR {goal.target.toLocaleString()}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-4">
                    <div
                      className="h-4 rounded-full transition-all duration-300"
                      style={{ 
                        width: `${goal.progress}%`,
                        backgroundColor: goal.color
                      }}
                    ></div>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Remaining</span>
                    <span className="font-medium text-gray-900">
                      NPR {(goal.target - goal.current).toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Monthly needed</span>
                    <span className="font-medium text-gray-900">
                      NPR {Math.ceil((goal.target - goal.current) / 12).toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default Analytics