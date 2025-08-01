import { useState, useEffect } from 'react'
import { Calculator, Clock, CheckCircle, AlertCircle, RefreshCw } from 'lucide-react'
import LoanService from '../services/loanService'
import RealtimeService from '../services/realtimeService'
import NotificationService from '../services/notificationService'

const Loans = () => {
  const [loanAmount, setLoanAmount] = useState(10000)
  const [loanTerm, setLoanTerm] = useState(30) // days
  const [showApplication, setShowApplication] = useState(false)
  const [loading, setLoading] = useState(false)
  const [eligibilityScore, setEligibilityScore] = useState(85)
  const [loanOptions, setLoanOptions] = useState([])
  const [activeLoans, setActiveLoans] = useState([])
  const [applicationData, setApplicationData] = useState({
    fullName: '',
    phoneNumber: '',
    purpose: 'personal',
    monthlyIncome: '',
    employmentType: 'employed'
  })

  // Calculate loan details using service
  const loanDetails = LoanService.calculateLoanDetails(loanAmount, loanTerm)

  // Initialize data and real-time connection
  useEffect(() => {
    loadInitialData()
    
    // Connect to real-time service
    RealtimeService.connect()
    
    // Listen for loan status updates
    RealtimeService.on('loanStatusUpdate', (data) => {
      setActiveLoans(prev => prev.map(loan => 
        loan.id === data.loan_id 
          ? { ...loan, status: data.status, remaining: data.remaining }
          : loan
      ))
      
      // Show notification
      NotificationService.showTransactionNotification({
        type: data.status === 'approved' ? 'loan_approved' : 'loan_status_update',
        amount: data.amount,
        status: data.status
      })
    })

    return () => {
      RealtimeService.disconnect()
    }
  }, [])

  // Load initial data
  const loadInitialData = async () => {
    setLoading(true)
    try {
      const [eligibility, offers, loans] = await Promise.all([
        LoanService.getEligibilityScore(),
        LoanService.getLoanOffers(),
        LoanService.getActiveLoans()
      ])
      
      setEligibilityScore(eligibility.score)
      setLoanOptions(offers)
      setActiveLoans(loans)
    } catch (error) {
      console.error('Failed to load loan data:', error)
      // Use fallback data
      setLoanOptions([
        { amount: 1000, term: 7, rate: 1.5, approval_time: '5 minutes' },
        { amount: 5000, term: 15, rate: 2.0, approval_time: '10 minutes' },
        { amount: 10000, term: 30, rate: 2.5, approval_time: '15 minutes' },
        { amount: 25000, term: 60, rate: 3.0, approval_time: '30 minutes' },
        { amount: 50000, term: 90, rate: 3.5, approval_time: '1 hour' }
      ])
      setActiveLoans([
        {
          id: 1,
          amount: 15000,
          remaining: 12000,
          dueDate: '2025-08-15',
          status: 'active'
        },
        {
          id: 2,
          amount: 5000,
          remaining: 0,
          dueDate: '2025-07-20',
          status: 'completed'
        }
      ])
    } finally {
      setLoading(false)
    }
  }

  // Handle loan application submission
  const handleLoanApplication = async () => {
    setLoading(true)
    try {
      const result = await LoanService.applyForLoan({
        amount: loanAmount,
        termDays: loanTerm,
        ...applicationData
      })
      
      if (result.success) {
        NotificationService.showNotification('Application Submitted', {
          body: `Your loan application for NPR ${loanAmount.toLocaleString()} has been submitted`
        })
        setShowApplication(false)
        loadInitialData() // Refresh data
      }
    } catch (error) {
      console.error('Loan application failed:', error)
      NotificationService.showNotification('Application Failed', {
        body: 'There was an error submitting your loan application'
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Loan Calculator */}
      <div className="card">
        <div className="flex items-center space-x-2 mb-4">
          <Calculator className="text-primary-600" size={24} />
          <h2 className="text-xl font-semibold text-gray-900">Loan Calculator</h2>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Loan Amount (NPR)
              </label>
              <input
                type="range"
                min="1000"
                max="50000"
                step="1000"
                value={loanAmount}
                onChange={(e) => setLoanAmount(Number(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-sm text-gray-500 mt-1">
                <span>1,000</span>
                <span className="font-semibold text-gray-900">NPR {loanAmount.toLocaleString()}</span>
                <span>50,000</span>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Loan Term (Days)
              </label>
              <select
                value={loanTerm}
                onChange={(e) => setLoanTerm(Number(e.target.value))}
                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value={7}>7 days</option>
                <option value={15}>15 days</option>
                <option value={30}>30 days</option>
                <option value={60}>60 days</option>
                <option value={90}>90 days</option>
              </select>
            </div>
          </div>
          
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="font-semibold text-gray-900 mb-3">Loan Summary</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Loan Amount:</span>
                <span className="font-semibold">NPR {loanAmount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Interest Rate:</span>
                <span className="font-semibold">{loanDetails.effectiveRate}% effective</span>
              </div>
              <div className="flex justify-between">
                <span>Interest Amount:</span>
                <span className="font-semibold">NPR {loanDetails.interest.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Term:</span>
                <span className="font-semibold">{loanTerm} days</span>
              </div>
              <div className="border-t pt-2 flex justify-between font-semibold text-lg">
                <span>Total Repayment:</span>
                <span className="text-primary-600">NPR {loanDetails.totalRepayment.toLocaleString()}</span>
              </div>
            </div>
            
            <button
              onClick={() => setShowApplication(true)}
              disabled={loading}
              className="w-full btn-primary mt-4 disabled:opacity-50"
            >
              {loading ? 'Processing...' : 'Apply for Loan'}
            </button>
          </div>
        </div>
      </div>

      {/* Eligibility Score */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Your Eligibility Score</h3>
          <div className="flex items-center space-x-2">
            <div className="text-2xl font-bold text-green-600">{eligibilityScore}</div>
            <div className="text-sm text-gray-500">/100</div>
          </div>
        </div>
        
        <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
          <div
            className="bg-green-500 h-3 rounded-full transition-all duration-300"
            style={{ width: `${eligibilityScore}%` }}
          ></div>
        </div>
        
        <div className="grid md:grid-cols-3 gap-4 text-sm">
          <div className="flex items-center space-x-2">
            <CheckCircle className="text-green-500" size={16} />
            <span>Wallet History: Good</span>
          </div>
          <div className="flex items-center space-x-2">
            <CheckCircle className="text-green-500" size={16} />
            <span>Repayment Record: Excellent</span>
          </div>
          <div className="flex items-center space-x-2">
            <AlertCircle className="text-yellow-500" size={16} />
            <span>Credit Score: Fair</span>
          </div>
        </div>
      </div>

      {/* Quick Loan Options */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Loan Options</h3>
        <div className="grid md:grid-cols-5 gap-4">
          {loanOptions.map((option, index) => (
            <button
              key={index}
              onClick={() => {
                setLoanAmount(option.amount)
                setLoanTerm(parseInt(option.term))
              }}
              className="p-4 border border-gray-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-colors text-center"
            >
              <div className="text-lg font-semibold text-gray-900">NPR {option.amount.toLocaleString()}</div>
              <div className="text-sm text-gray-500">{option.term}</div>
              <div className="text-sm text-primary-600 font-medium">{option.rate}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Active Loans */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Your Loans</h3>
        <div className="space-y-4">
          {activeLoans.map((loan) => (
            <div key={loan.id} className="border border-gray-200 rounded-lg p-4">
              <div className="flex justify-between items-start">
                <div>
                  <div className="font-semibold text-gray-900">NPR {loan.amount.toLocaleString()}</div>
                  <div className="text-sm text-gray-500">Due: {loan.dueDate}</div>
                </div>
                <div className="text-right">
                  <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                    loan.status === 'active' 
                      ? 'bg-yellow-100 text-yellow-800' 
                      : 'bg-green-100 text-green-800'
                  }`}>
                    <Clock size={12} className="mr-1" />
                    {loan.status === 'active' ? 'Active' : 'Completed'}
                  </div>
                </div>
              </div>
              
              {loan.status === 'active' && (
                <div className="mt-3">
                  <div className="flex justify-between text-sm mb-2">
                    <span>Remaining: NPR {loan.remaining.toLocaleString()}</span>
                    <span>{Math.round((loan.remaining / loan.amount) * 100)}% left</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-primary-600 h-2 rounded-full"
                      style={{ width: `${100 - (loan.remaining / loan.amount) * 100}%` }}
                    ></div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Loan Application Modal */}
      {showApplication && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Loan Application</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <input 
                  type="text" 
                  value={applicationData.fullName}
                  onChange={(e) => setApplicationData(prev => ({...prev, fullName: e.target.value}))}
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                <input 
                  type="tel" 
                  value={applicationData.phoneNumber}
                  onChange={(e) => setApplicationData(prev => ({...prev, phoneNumber: e.target.value}))}
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Monthly Income (NPR)</label>
                <input 
                  type="number" 
                  value={applicationData.monthlyIncome}
                  onChange={(e) => setApplicationData(prev => ({...prev, monthlyIncome: e.target.value}))}
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Purpose</label>
                <select 
                  value={applicationData.purpose}
                  onChange={(e) => setApplicationData(prev => ({...prev, purpose: e.target.value}))}
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="personal">Personal</option>
                  <option value="business">Business</option>
                  <option value="emergency">Emergency</option>
                  <option value="education">Education</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Employment Type</label>
                <select 
                  value={applicationData.employmentType}
                  onChange={(e) => setApplicationData(prev => ({...prev, employmentType: e.target.value}))}
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="employed">Employed</option>
                  <option value="self-employed">Self Employed</option>
                  <option value="business">Business Owner</option>
                  <option value="student">Student</option>
                </select>
              </div>
            </div>
            
            <div className="flex space-x-4 mt-6">
              <button
                onClick={() => setShowApplication(false)}
                disabled={loading}
                className="flex-1 btn-secondary disabled:opacity-50"
              >
                Cancel
              </button>
              <button 
                onClick={handleLoanApplication}
                disabled={loading || !applicationData.fullName || !applicationData.phoneNumber}
                className="flex-1 btn-primary disabled:opacity-50"
              >
                {loading ? 'Submitting...' : 'Submit Application'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Loans