import ApiService from './api.js'

class LoanService {
  // Apply for a new loan
  async applyForLoan(loanData) {
    try {
      const response = await ApiService.post('/loans/apply', {
        amount: loanData.amount,
        term_days: loanData.termDays,
        purpose: loanData.purpose,
        applicant_name: loanData.applicantName,
        phone_number: loanData.phoneNumber,
        monthly_income: loanData.monthlyIncome,
        employment_type: loanData.employmentType,
        requested_at: new Date().toISOString(),
      })
      
      return response
    } catch (error) {
      console.error('Loan application failed:', error)
      throw error
    }
  }

  // Get loan eligibility score
  async getEligibilityScore() {
    try {
      const response = await ApiService.get('/loans/eligibility')
      return response
    } catch (error) {
      console.error('Failed to get eligibility score:', error)
      // Return mock data for demo
      return {
        score: 85,
        factors: {
          wallet_history: 'good',
          repayment_record: 'excellent',
          credit_score: 'fair',
          income_stability: 'good'
        }
      }
    }
  }

  // Get active loans
  async getActiveLoans() {
    try {
      return await ApiService.get('/loans/active')
    } catch (error) {
      console.error('Failed to get active loans:', error)
      throw error
    }
  }

  // Get loan history
  async getLoanHistory() {
    try {
      return await ApiService.get('/loans/history')
    } catch (error) {
      console.error('Failed to get loan history:', error)
      throw error
    }
  }

  // Make loan repayment
  async makeRepayment(loanId, amount, walletType) {
    try {
      return await ApiService.post(`/loans/${loanId}/repay`, {
        amount,
        wallet_type: walletType,
        payment_method: 'wallet',
        transaction_id: `REPAY_${Date.now()}`,
      })
    } catch (error) {
      console.error('Loan repayment failed:', error)
      throw error
    }
  }

  // Calculate loan details
  calculateLoanDetails(amount, termDays, interestRate = 2.5) {
    const monthlyRate = interestRate / 100
    const interest = (amount * monthlyRate * termDays) / 30
    const totalRepayment = amount + interest
    
    return {
      principal: amount,
      interest: Math.round(interest),
      totalRepayment: Math.round(totalRepayment),
      dailyRate: (interest / termDays).toFixed(2),
      effectiveRate: ((interest / amount) * 100).toFixed(2)
    }
  }

  // Get loan offers based on user profile
  async getLoanOffers() {
    try {
      return await ApiService.get('/loans/offers')
    } catch (error) {
      console.error('Failed to get loan offers:', error)
      // Return mock offers for demo
      return [
        { amount: 1000, term: 7, rate: 1.5, approval_time: '5 minutes' },
        { amount: 5000, term: 15, rate: 2.0, approval_time: '10 minutes' },
        { amount: 10000, term: 30, rate: 2.5, approval_time: '15 minutes' },
        { amount: 25000, term: 60, rate: 3.0, approval_time: '30 minutes' },
        { amount: 50000, term: 90, rate: 3.5, approval_time: '1 hour' }
      ]
    }
  }

  // Check loan status
  async checkLoanStatus(loanId) {
    try {
      return await ApiService.get(`/loans/${loanId}/status`)
    } catch (error) {
      console.error('Failed to check loan status:', error)
      throw error
    }
  }

  // Update loan application
  async updateLoanApplication(loanId, updateData) {
    try {
      return await ApiService.put(`/loans/${loanId}`, updateData)
    } catch (error) {
      console.error('Failed to update loan application:', error)
      throw error
    }
  }
}

export default new LoanService()