import ApiService from './api.js'

class CreditScoringService {
  constructor() {
    this.scoringModel = null
    this.userProfile = null
  }

  // AI-powered credit scoring algorithm
  async calculateCreditScore(userData) {
    try {
      const response = await ApiService.post('/credit/calculate-score', {
        user_data: userData,
        model_version: '2.1',
        include_ai_factors: true
      })
      
      if (response.success) {
        return response.credit_analysis
      }
      
      // Fallback to local AI scoring if API fails
      return this.localAIScoring(userData)
    } catch (error) {
      console.error('Credit scoring failed:', error)
      return this.localAIScoring(userData)
    }
  }

  // Local AI scoring algorithm (fallback)
  localAIScoring(userData) {
    const factors = {
      transactionHistory: this.analyzeTransactionHistory(userData.transactions || []),
      walletUsage: this.analyzeWalletUsage(userData.wallets || []),
      repaymentBehavior: this.analyzeRepaymentBehavior(userData.loans || []),
      socialSignals: this.analyzeSocialSignals(userData.social || {}),
      deviceBehavior: this.analyzeDeviceBehavior(userData.device || {}),
      networkAnalysis: this.analyzeNetworkConnections(userData.network || {})
    }

    const score = this.computeWeightedScore(factors)
    const riskLevel = this.determineRiskLevel(score)
    const recommendations = this.generateRecommendations(factors, score)

    return {
      score: Math.round(score),
      risk_level: riskLevel,
      factors: factors,
      recommendations: recommendations,
      confidence: this.calculateConfidence(factors),
      last_updated: new Date().toISOString(),
      model_version: 'local_ai_2.1'
    }
  }

  // Analyze transaction patterns using AI
  analyzeTransactionHistory(transactions) {
    if (!transactions.length) return { score: 300, weight: 0.25 }

    const patterns = {
      frequency: this.calculateTransactionFrequency(transactions),
      consistency: this.calculateTransactionConsistency(transactions),
      diversity: this.calculateTransactionDiversity(transactions),
      amounts: this.analyzeTransactionAmounts(transactions),
      timing: this.analyzeTransactionTiming(transactions)
    }

    // AI scoring based on patterns
    let score = 300 // Base score
    
    // Frequency scoring (0-200 points)
    if (patterns.frequency > 50) score += 200
    else if (patterns.frequency > 20) score += 150
    else if (patterns.frequency > 10) score += 100
    else score += patterns.frequency * 5

    // Consistency scoring (0-150 points)
    score += patterns.consistency * 150

    // Diversity scoring (0-100 points)
    score += patterns.diversity * 100

    // Amount stability (0-100 points)
    score += patterns.amounts.stability * 100

    // Timing regularity (0-50 points)
    score += patterns.timing.regularity * 50

    return {
      score: Math.min(score, 850),
      weight: 0.35,
      patterns: patterns,
      insights: this.generateTransactionInsights(patterns)
    }
  }

  // Analyze wallet usage patterns
  analyzeWalletUsage(wallets) {
    if (!wallets.length) return { score: 300, weight: 0.20 }

    const usage = {
      diversification: wallets.length / 5, // Max 5 wallets
      balanceDistribution: this.calculateBalanceDistribution(wallets),
      activityLevel: this.calculateWalletActivity(wallets),
      longevity: this.calculateWalletLongevity(wallets)
    }

    let score = 300
    score += usage.diversification * 100 // Up to 100 points
    score += usage.balanceDistribution * 150 // Up to 150 points
    score += usage.activityLevel * 200 // Up to 200 points
    score += usage.longevity * 100 // Up to 100 points

    return {
      score: Math.min(score, 850),
      weight: 0.20,
      usage: usage,
      insights: this.generateWalletInsights(usage)
    }
  }

  // Analyze repayment behavior using ML
  analyzeRepaymentBehavior(loans) {
    if (!loans.length) return { score: 400, weight: 0.25 }

    const behavior = {
      onTimePayments: this.calculateOnTimePaymentRate(loans),
      earlyPayments: this.calculateEarlyPaymentRate(loans),
      defaultRate: this.calculateDefaultRate(loans),
      amountAccuracy: this.calculatePaymentAccuracy(loans),
      communicationPattern: this.analyzeCommunicationPattern(loans)
    }

    let score = 300
    score += behavior.onTimePayments * 300 // Up to 300 points
    score += behavior.earlyPayments * 100 // Up to 100 points
    score -= behavior.defaultRate * 400 // Penalty up to 400 points
    score += behavior.amountAccuracy * 100 // Up to 100 points
    score += behavior.communicationPattern * 50 // Up to 50 points

    return {
      score: Math.max(Math.min(score, 850), 300),
      weight: 0.30,
      behavior: behavior,
      insights: this.generateRepaymentInsights(behavior)
    }
  }

  // Analyze social signals (with privacy protection)
  analyzeSocialSignals(socialData) {
    const signals = {
      networkStability: socialData.networkStability || 0.5,
      referenceQuality: socialData.referenceQuality || 0.5,
      socialProof: socialData.socialProof || 0.5,
      communityEngagement: socialData.communityEngagement || 0.5
    }

    let score = 300
    score += signals.networkStability * 100
    score += signals.referenceQuality * 100
    score += signals.socialProof * 50
    score += signals.communityEngagement * 50

    return {
      score: Math.min(score, 850),
      weight: 0.10,
      signals: signals,
      insights: ['Social signals provide additional context for creditworthiness']
    }
  }

  // Analyze device and behavioral patterns
  analyzeDeviceBehavior(deviceData) {
    const behavior = {
      deviceConsistency: deviceData.consistency || 0.7,
      locationStability: deviceData.locationStability || 0.6,
      usagePatterns: deviceData.usagePatterns || 0.5,
      securityScore: deviceData.securityScore || 0.8
    }

    let score = 300
    score += behavior.deviceConsistency * 100
    score += behavior.locationStability * 100
    score += behavior.usagePatterns * 50
    score += behavior.securityScore * 100

    return {
      score: Math.min(score, 850),
      weight: 0.05,
      behavior: behavior,
      insights: ['Device behavior indicates user stability and security awareness']
    }
  }

  // Network analysis for fraud detection
  analyzeNetworkConnections(networkData) {
    const analysis = {
      riskScore: networkData.riskScore || 0.1,
      fraudIndicators: networkData.fraudIndicators || 0.05,
      networkHealth: networkData.networkHealth || 0.9
    }

    let score = 400
    score -= analysis.riskScore * 200 // Penalty for risk
    score -= analysis.fraudIndicators * 300 // Penalty for fraud indicators
    score += analysis.networkHealth * 100 // Bonus for healthy network

    return {
      score: Math.max(Math.min(score, 850), 300),
      weight: 0.05,
      analysis: analysis,
      insights: ['Network analysis helps identify potential fraud risks']
    }
  }

  // Compute weighted final score
  computeWeightedScore(factors) {
    let totalScore = 0
    let totalWeight = 0

    Object.values(factors).forEach(factor => {
      totalScore += factor.score * factor.weight
      totalWeight += factor.weight
    })

    return totalScore / totalWeight
  }

  // Determine risk level based on score
  determineRiskLevel(score) {
    if (score >= 750) return 'low'
    if (score >= 650) return 'medium'
    if (score >= 550) return 'high'
    return 'very_high'
  }

  // Generate AI-powered recommendations
  generateRecommendations(factors, score) {
    const recommendations = []

    if (factors.transactionHistory.score < 600) {
      recommendations.push({
        type: 'transaction_improvement',
        title: 'Increase Transaction Activity',
        description: 'Regular transactions help build a stronger credit profile',
        impact: 'medium',
        timeframe: '3-6 months'
      })
    }

    if (factors.walletUsage.score < 500) {
      recommendations.push({
        type: 'wallet_diversification',
        title: 'Diversify Wallet Usage',
        description: 'Using multiple wallets shows financial sophistication',
        impact: 'low',
        timeframe: '1-3 months'
      })
    }

    if (factors.repaymentBehavior.score < 700) {
      recommendations.push({
        type: 'repayment_improvement',
        title: 'Improve Repayment Consistency',
        description: 'Consistent on-time payments significantly boost credit score',
        impact: 'high',
        timeframe: '6-12 months'
      })
    }

    if (score < 650) {
      recommendations.push({
        type: 'credit_building',
        title: 'Consider Credit Building Loan',
        description: 'Small loans with perfect repayment can improve your score',
        impact: 'high',
        timeframe: '6-12 months'
      })
    }

    return recommendations
  }

  // Calculate confidence in the score
  calculateConfidence(factors) {
    let confidence = 0.5 // Base confidence

    // More data = higher confidence
    if (factors.transactionHistory.patterns?.frequency > 20) confidence += 0.2
    if (factors.repaymentBehavior.behavior?.onTimePayments > 0.8) confidence += 0.2
    if (factors.walletUsage.usage?.diversification > 0.6) confidence += 0.1

    return Math.min(confidence, 0.95)
  }

  // Helper methods for pattern analysis
  calculateTransactionFrequency(transactions) {
    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
    return transactions.filter(t => new Date(t.date) > thirtyDaysAgo).length
  }

  calculateTransactionConsistency(transactions) {
    if (transactions.length < 2) return 0
    
    const amounts = transactions.map(t => t.amount)
    const mean = amounts.reduce((a, b) => a + b, 0) / amounts.length
    const variance = amounts.reduce((sum, amount) => sum + Math.pow(amount - mean, 2), 0) / amounts.length
    const stdDev = Math.sqrt(variance)
    
    return Math.max(0, 1 - (stdDev / mean))
  }

  calculateTransactionDiversity(transactions) {
    const categories = new Set(transactions.map(t => t.category))
    return Math.min(categories.size / 10, 1) // Max 10 categories
  }

  analyzeTransactionAmounts(transactions) {
    const amounts = transactions.map(t => Math.abs(t.amount))
    const mean = amounts.reduce((a, b) => a + b, 0) / amounts.length
    const max = Math.max(...amounts)
    const min = Math.min(...amounts)
    
    return {
      average: mean,
      stability: 1 - ((max - min) / mean),
      trend: this.calculateTrend(amounts)
    }
  }

  analyzeTransactionTiming(transactions) {
    const hours = transactions.map(t => new Date(t.date).getHours())
    const dayVariation = new Set(hours).size / 24
    
    return {
      regularity: 1 - dayVariation,
      businessHours: hours.filter(h => h >= 9 && h <= 17).length / hours.length
    }
  }

  calculateTrend(values) {
    if (values.length < 2) return 0
    
    let trend = 0
    for (let i = 1; i < values.length; i++) {
      trend += values[i] > values[i-1] ? 1 : -1
    }
    
    return trend / (values.length - 1)
  }

  // Get real-time credit score
  async getRealTimeCreditScore(userId) {
    try {
      const response = await ApiService.get(`/credit/score/${userId}`)
      return response
    } catch (error) {
      console.error('Failed to get real-time credit score:', error)
      throw error
    }
  }

  // Update credit score based on new activity
  async updateCreditScore(userId, activityData) {
    try {
      const response = await ApiService.post(`/credit/update/${userId}`, {
        activity: activityData,
        timestamp: new Date().toISOString()
      })
      return response
    } catch (error) {
      console.error('Failed to update credit score:', error)
      throw error
    }
  }

  // Get credit score history
  async getCreditScoreHistory(userId, period = '12m') {
    try {
      const response = await ApiService.get(`/credit/history/${userId}?period=${period}`)
      return response
    } catch (error) {
      console.error('Failed to get credit score history:', error)
      throw error
    }
  }

  // Generate credit report
  async generateCreditReport(userId) {
    try {
      const response = await ApiService.post(`/credit/report/${userId}`)
      return response
    } catch (error) {
      console.error('Failed to generate credit report:', error)
      throw error
    }
  }

  // Additional helper methods
  generateTransactionInsights(patterns) {
    const insights = []
    
    if (patterns.frequency > 30) {
      insights.push('High transaction frequency indicates active financial engagement')
    }
    
    if (patterns.consistency > 0.8) {
      insights.push('Consistent transaction patterns show financial stability')
    }
    
    if (patterns.diversity > 0.7) {
      insights.push('Diverse transaction categories demonstrate financial sophistication')
    }
    
    return insights
  }

  generateWalletInsights(usage) {
    const insights = []
    
    if (usage.diversification > 0.6) {
      insights.push('Good wallet diversification reduces dependency risk')
    }
    
    if (usage.activityLevel > 0.8) {
      insights.push('High wallet activity shows regular financial engagement')
    }
    
    return insights
  }

  generateRepaymentInsights(behavior) {
    const insights = []
    
    if (behavior.onTimePayments > 0.9) {
      insights.push('Excellent payment history demonstrates reliability')
    }
    
    if (behavior.earlyPayments > 0.3) {
      insights.push('Early payments indicate strong financial management')
    }
    
    if (behavior.defaultRate > 0.1) {
      insights.push('Payment defaults negatively impact creditworthiness')
    }
    
    return insights
  }

  // Additional calculation methods
  calculateBalanceDistribution(wallets) {
    if (!wallets.length) return 0
    
    const balances = wallets.map(w => w.balance || 0)
    const total = balances.reduce((a, b) => a + b, 0)
    
    if (total === 0) return 0
    
    // Calculate how evenly distributed the balances are
    const ideal = total / wallets.length
    const variance = balances.reduce((sum, balance) => sum + Math.pow(balance - ideal, 2), 0) / balances.length
    
    return Math.max(0, 1 - (Math.sqrt(variance) / total))
  }

  calculateWalletActivity(wallets) {
    const activeWallets = wallets.filter(w => w.lastActivity && 
      new Date(w.lastActivity) > new Date(Date.now() - 30 * 24 * 60 * 60 * 1000))
    
    return wallets.length > 0 ? activeWallets.length / wallets.length : 0
  }

  calculateWalletLongevity(wallets) {
    if (!wallets.length) return 0
    
    const avgAge = wallets.reduce((sum, wallet) => {
      const age = wallet.createdAt ? 
        (Date.now() - new Date(wallet.createdAt).getTime()) / (365 * 24 * 60 * 60 * 1000) : 0
      return sum + age
    }, 0) / wallets.length
    
    return Math.min(avgAge / 2, 1) // 2 years = max score
  }

  calculateOnTimePaymentRate(loans) {
    if (!loans.length) return 0
    
    const payments = loans.flatMap(loan => loan.payments || [])
    const onTimePayments = payments.filter(payment => 
      new Date(payment.paidDate) <= new Date(payment.dueDate)
    )
    
    return payments.length > 0 ? onTimePayments.length / payments.length : 0
  }

  calculateEarlyPaymentRate(loans) {
    if (!loans.length) return 0
    
    const payments = loans.flatMap(loan => loan.payments || [])
    const earlyPayments = payments.filter(payment => 
      new Date(payment.paidDate) < new Date(payment.dueDate)
    )
    
    return payments.length > 0 ? earlyPayments.length / payments.length : 0
  }

  calculateDefaultRate(loans) {
    if (!loans.length) return 0
    
    const defaultedLoans = loans.filter(loan => loan.status === 'defaulted')
    return defaultedLoans.length / loans.length
  }

  calculatePaymentAccuracy(loans) {
    if (!loans.length) return 0
    
    const payments = loans.flatMap(loan => loan.payments || [])
    const accuratePayments = payments.filter(payment => 
      Math.abs(payment.paidAmount - payment.dueAmount) < 1 // Within 1 NPR
    )
    
    return payments.length > 0 ? accuratePayments.length / payments.length : 0
  }

  analyzeCommunicationPattern(loans) {
    // Analyze how well the user communicates about payment issues
    const communicationScore = loans.reduce((score, loan) => {
      if (loan.communicationHistory) {
        const proactiveComm = loan.communicationHistory.filter(c => c.initiatedBy === 'user').length
        const totalComm = loan.communicationHistory.length
        return score + (totalComm > 0 ? proactiveComm / totalComm : 0)
      }
      return score
    }, 0)
    
    return loans.length > 0 ? communicationScore / loans.length : 0.5
  }
}

export default new CreditScoringService()