import ApiService from './api.js'

class RemittanceService {
  constructor() {
    this.exchangeRates = {}
    this.corridors = []
    this.partners = []
  }

  // Get available remittance corridors
  async getRemittanceCorridors() {
    try {
      const response = await ApiService.get('/remittance/corridors')
      this.corridors = response.corridors
      return response
    } catch (error) {
      console.error('Failed to get remittance corridors:', error)
      // Return mock data for demo
      return {
        success: true,
        corridors: [
          {
            id: 'uae-nepal',
            from_country: 'UAE',
            to_country: 'Nepal',
            from_currency: 'AED',
            to_currency: 'NPR',
            min_amount: 50,
            max_amount: 50000,
            processing_time: '2-4 hours',
            fee_percentage: 1.5,
            exchange_rate: 36.25,
            available: true,
            popular: true
          },
          {
            id: 'qatar-nepal',
            from_country: 'Qatar',
            to_country: 'Nepal',
            from_currency: 'QAR',
            to_currency: 'NPR',
            min_amount: 50,
            max_amount: 40000,
            processing_time: '3-6 hours',
            fee_percentage: 1.8,
            exchange_rate: 29.15,
            available: true,
            popular: true
          },
          {
            id: 'saudi-nepal',
            from_country: 'Saudi Arabia',
            to_country: 'Nepal',
            from_currency: 'SAR',
            to_currency: 'NPR',
            min_amount: 100,
            max_amount: 60000,
            processing_time: '4-8 hours',
            fee_percentage: 2.0,
            exchange_rate: 28.45,
            available: true,
            popular: true
          },
          {
            id: 'malaysia-nepal',
            from_country: 'Malaysia',
            to_country: 'Nepal',
            from_currency: 'MYR',
            to_currency: 'NPR',
            min_amount: 50,
            max_amount: 30000,
            processing_time: '6-12 hours',
            fee_percentage: 2.2,
            exchange_rate: 24.80,
            available: true,
            popular: false
          },
          {
            id: 'usa-nepal',
            from_country: 'United States',
            to_country: 'Nepal',
            from_currency: 'USD',
            to_currency: 'NPR',
            min_amount: 25,
            max_amount: 75000,
            processing_time: '1-2 days',
            fee_percentage: 2.5,
            exchange_rate: 134.25,
            available: true,
            popular: false
          },
          {
            id: 'uk-nepal',
            from_country: 'United Kingdom',
            to_country: 'Nepal',
            from_currency: 'GBP',
            to_currency: 'NPR',
            min_amount: 20,
            max_amount: 50000,
            processing_time: '1-2 days',
            fee_percentage: 2.3,
            exchange_rate: 165.80,
            available: true,
            popular: false
          }
        ]
      }
    }
  }

  // Get real-time exchange rates
  async getExchangeRates(fromCurrency, toCurrency) {
    try {
      const response = await ApiService.get(`/remittance/rates?from=${fromCurrency}&to=${toCurrency}`)
      this.exchangeRates[`${fromCurrency}-${toCurrency}`] = response.rate
      return response
    } catch (error) {
      console.error('Failed to get exchange rates:', error)
      // Return mock rates
      const mockRates = {
        'AED-NPR': 36.25,
        'QAR-NPR': 29.15,
        'SAR-NPR': 28.45,
        'MYR-NPR': 24.80,
        'USD-NPR': 134.25,
        'GBP-NPR': 165.80,
        'EUR-NPR': 145.60,
        'AUD-NPR': 85.40
      }
      
      const rate = mockRates[`${fromCurrency}-${toCurrency}`] || 1
      return {
        success: true,
        rate: rate,
        last_updated: new Date().toISOString(),
        spread: 0.5 // 0.5% spread
      }
    }
  }

  // Calculate remittance quote
  async calculateQuote(quoteData) {
    try {
      const response = await ApiService.post('/remittance/quote', {
        from_country: quoteData.fromCountry,
        to_country: quoteData.toCountry,
        from_currency: quoteData.fromCurrency,
        to_currency: quoteData.toCurrency,
        send_amount: quoteData.sendAmount,
        delivery_method: quoteData.deliveryMethod,
        purpose: quoteData.purpose
      })
      
      return response
    } catch (error) {
      console.error('Failed to calculate quote:', error)
      // Calculate mock quote
      return this.calculateMockQuote(quoteData)
    }
  }

  // Calculate mock quote for demo
  calculateMockQuote(quoteData) {
    const corridor = this.corridors.find(c => 
      c.from_country.toLowerCase() === quoteData.fromCountry.toLowerCase() &&
      c.to_country.toLowerCase() === quoteData.toCountry.toLowerCase()
    )
    
    if (!corridor) {
      throw new Error('Corridor not supported')
    }
    
    const sendAmount = parseFloat(quoteData.sendAmount)
    const exchangeRate = corridor.exchange_rate
    const feePercentage = corridor.fee_percentage
    
    // Calculate fees
    const transferFee = (sendAmount * feePercentage) / 100
    const totalFees = transferFee
    const totalDebit = sendAmount + totalFees
    
    // Calculate receive amount
    const receiveAmount = sendAmount * exchangeRate
    
    // Delivery method adjustments
    const deliveryAdjustments = {
      'bank_deposit': 0,
      'cash_pickup': -0.5, // 0.5% less rate for cash pickup
      'mobile_wallet': 0.2, // 0.2% better rate for mobile wallet
      'home_delivery': -1.0 // 1% less rate for home delivery
    }
    
    const adjustment = deliveryAdjustments[quoteData.deliveryMethod] || 0
    const adjustedRate = exchangeRate * (1 + adjustment / 100)
    const finalReceiveAmount = sendAmount * adjustedRate
    
    return {
      success: true,
      quote: {
        quote_id: `QT_${Date.now()}`,
        send_amount: sendAmount,
        send_currency: quoteData.fromCurrency,
        receive_amount: Math.round(finalReceiveAmount),
        receive_currency: quoteData.toCurrency,
        exchange_rate: adjustedRate,
        transfer_fee: Math.round(transferFee),
        total_fees: Math.round(totalFees),
        total_debit: Math.round(totalDebit),
        delivery_method: quoteData.deliveryMethod,
        processing_time: corridor.processing_time,
        expires_at: new Date(Date.now() + 15 * 60 * 1000).toISOString(), // 15 minutes
        corridor_id: corridor.id
      }
    }
  }

  // Create remittance transaction
  async createRemittance(remittanceData) {
    try {
      const response = await ApiService.post('/remittance/create', {
        quote_id: remittanceData.quoteId,
        sender: {
          first_name: remittanceData.sender.firstName,
          last_name: remittanceData.sender.lastName,
          email: remittanceData.sender.email,
          phone: remittanceData.sender.phone,
          address: remittanceData.sender.address,
          id_type: remittanceData.sender.idType,
          id_number: remittanceData.sender.idNumber,
          date_of_birth: remittanceData.sender.dateOfBirth,
          nationality: remittanceData.sender.nationality,
          occupation: remittanceData.sender.occupation
        },
        recipient: {
          first_name: remittanceData.recipient.firstName,
          last_name: remittanceData.recipient.lastName,
          phone: remittanceData.recipient.phone,
          address: remittanceData.recipient.address,
          bank_account: remittanceData.recipient.bankAccount,
          mobile_wallet: remittanceData.recipient.mobileWallet,
          id_number: remittanceData.recipient.idNumber
        },
        purpose: remittanceData.purpose,
        source_of_funds: remittanceData.sourceOfFunds,
        delivery_method: remittanceData.deliveryMethod,
        payment_method: remittanceData.paymentMethod,
        special_instructions: remittanceData.specialInstructions
      })
      
      return response
    } catch (error) {
      console.error('Remittance creation failed:', error)
      throw error
    }
  }

  // Get remittance status
  async getRemittanceStatus(transactionId) {
    try {
      const response = await ApiService.get(`/remittance/status/${transactionId}`)
      return response
    } catch (error) {
      console.error('Failed to get remittance status:', error)
      // Return mock status
      return {
        success: true,
        transaction: {
          id: transactionId,
          status: 'processing',
          status_message: 'Your transfer is being processed',
          created_at: new Date().toISOString(),
          estimated_completion: new Date(Date.now() + 4 * 60 * 60 * 1000).toISOString(),
          tracking_steps: [
            { step: 'Payment Received', completed: true, timestamp: new Date().toISOString() },
            { step: 'Compliance Check', completed: true, timestamp: new Date().toISOString() },
            { step: 'Processing Transfer', completed: false, timestamp: null },
            { step: 'Funds Delivered', completed: false, timestamp: null }
          ]
        }
      }
    }
  }

  // Get remittance history
  async getRemittanceHistory(filters = {}) {
    try {
      const queryParams = new URLSearchParams(filters).toString()
      const response = await ApiService.get(`/remittance/history?${queryParams}`)
      return response
    } catch (error) {
      console.error('Failed to get remittance history:', error)
      // Return mock history
      return {
        success: true,
        transactions: [
          {
            id: 'RMT_001',
            send_amount: 1000,
            send_currency: 'AED',
            receive_amount: 36250,
            receive_currency: 'NPR',
            recipient_name: 'Ram Sharma',
            status: 'completed',
            created_at: '2025-01-25T10:30:00Z',
            completed_at: '2025-01-25T14:15:00Z'
          },
          {
            id: 'RMT_002',
            send_amount: 500,
            send_currency: 'QAR',
            receive_amount: 14575,
            receive_currency: 'NPR',
            recipient_name: 'Sita Devi',
            status: 'processing',
            created_at: '2025-01-28T08:20:00Z',
            completed_at: null
          }
        ]
      }
    }
  }

  // Cancel remittance
  async cancelRemittance(transactionId, reason) {
    try {
      const response = await ApiService.post(`/remittance/cancel/${transactionId}`, {
        reason: reason,
        cancel_timestamp: new Date().toISOString()
      })
      
      return response
    } catch (error) {
      console.error('Remittance cancellation failed:', error)
      throw error
    }
  }

  // Get delivery methods for a corridor
  async getDeliveryMethods(corridorId) {
    try {
      const response = await ApiService.get(`/remittance/delivery-methods/${corridorId}`)
      return response
    } catch (error) {
      console.error('Failed to get delivery methods:', error)
      // Return mock delivery methods
      return {
        success: true,
        delivery_methods: [
          {
            id: 'bank_deposit',
            name: 'Bank Deposit',
            description: 'Direct deposit to recipient bank account',
            processing_time: '2-4 hours',
            fee: 0,
            available: true,
            requirements: ['Bank account number', 'Bank name', 'Branch name']
          },
          {
            id: 'mobile_wallet',
            name: 'Mobile Wallet',
            description: 'Transfer to eSewa, Khalti, or IME Pay',
            processing_time: '1-2 hours',
            fee: 0,
            available: true,
            requirements: ['Mobile wallet number', 'Wallet provider']
          },
          {
            id: 'cash_pickup',
            name: 'Cash Pickup',
            description: 'Recipient collects cash from agent location',
            processing_time: '30 minutes - 2 hours',
            fee: 50,
            available: true,
            requirements: ['Valid ID', 'Transaction reference']
          },
          {
            id: 'home_delivery',
            name: 'Home Delivery',
            description: 'Cash delivered to recipient address',
            processing_time: '4-8 hours',
            fee: 100,
            available: true,
            requirements: ['Valid address', 'Phone number', 'Valid ID']
          }
        ]
      }
    }
  }

  // Get agent locations for cash pickup
  async getAgentLocations(city, country = 'Nepal') {
    try {
      const response = await ApiService.get(`/remittance/agents?city=${city}&country=${country}`)
      return response
    } catch (error) {
      console.error('Failed to get agent locations:', error)
      // Return mock agent locations
      return {
        success: true,
        agents: [
          {
            id: 'AGT_001',
            name: 'NepalPay Agent - Thamel',
            address: 'Thamel Marg, Kathmandu',
            phone: '+977-1-4567890',
            hours: '9:00 AM - 8:00 PM',
            coordinates: { lat: 27.7172, lng: 85.3240 }
          },
          {
            id: 'AGT_002',
            name: 'NepalPay Agent - New Road',
            address: 'New Road, Kathmandu',
            phone: '+977-1-4567891',
            hours: '10:00 AM - 7:00 PM',
            coordinates: { lat: 27.7024, lng: 85.3077 }
          }
        ]
      }
    }
  }

  // Verify recipient identity
  async verifyRecipient(recipientData) {
    try {
      const response = await ApiService.post('/remittance/verify-recipient', {
        first_name: recipientData.firstName,
        last_name: recipientData.lastName,
        phone: recipientData.phone,
        id_number: recipientData.idNumber,
        bank_account: recipientData.bankAccount
      })
      
      return response
    } catch (error) {
      console.error('Recipient verification failed:', error)
      throw error
    }
  }

  // Get compliance requirements
  async getComplianceRequirements(corridorId, amount) {
    try {
      const response = await ApiService.get(`/remittance/compliance/${corridorId}?amount=${amount}`)
      return response
    } catch (error) {
      console.error('Failed to get compliance requirements:', error)
      // Return mock compliance requirements
      return {
        success: true,
        requirements: {
          kyc_required: amount > 1000,
          documents_required: amount > 5000 ? ['passport', 'visa', 'salary_certificate'] : ['passport'],
          max_monthly_limit: 50000,
          purpose_required: true,
          source_of_funds_required: amount > 2000,
          additional_verification: amount > 10000
        }
      }
    }
  }

  // Submit compliance documents
  async submitComplianceDocuments(transactionId, documents) {
    try {
      const response = await ApiService.post(`/remittance/compliance/submit/${transactionId}`, {
        documents: documents,
        submission_timestamp: new Date().toISOString()
      })
      
      return response
    } catch (error) {
      console.error('Compliance document submission failed:', error)
      throw error
    }
  }

  // Get supported banks for a country
  async getSupportedBanks(country) {
    try {
      const response = await ApiService.get(`/remittance/banks/${country}`)
      return response
    } catch (error) {
      console.error('Failed to get supported banks:', error)
      // Return mock banks for Nepal
      if (country.toLowerCase() === 'nepal') {
        return {
          success: true,
          banks: [
            { code: 'NABIL', name: 'Nabil Bank Limited', swift: 'NARBNPKA' },
            { code: 'NIBL', name: 'Nepal Investment Bank Limited', swift: 'NIBLNPKA' },
            { code: 'SCBNL', name: 'Standard Chartered Bank Nepal Limited', swift: 'SCBLNPKA' },
            { code: 'HBL', name: 'Himalayan Bank Limited', swift: 'HIMANPKA' },
            { code: 'NCCB', name: 'Nepal Credit and Commerce Bank Limited', swift: 'NCCBNPKA' },
            { code: 'EBL', name: 'Everest Bank Limited', swift: 'EVBLNPKA' },
            { code: 'BOK', name: 'Bank of Kathmandu Limited', swift: 'BOKLNPKA' },
            { code: 'NMB', name: 'NMB Bank Limited', swift: 'NMBLNPKA' }
          ]
        }
      }
      return { success: true, banks: [] }
    }
  }

  // Rate alert subscription
  async subscribeToRateAlerts(alertData) {
    try {
      const response = await ApiService.post('/remittance/rate-alerts/subscribe', {
        from_currency: alertData.fromCurrency,
        to_currency: alertData.toCurrency,
        target_rate: alertData.targetRate,
        alert_type: alertData.alertType, // 'above', 'below', 'change'
        email: alertData.email,
        phone: alertData.phone
      })
      
      return response
    } catch (error) {
      console.error('Rate alert subscription failed:', error)
      throw error
    }
  }

  // Utility methods
  formatAmount(amount, currency) {
    const formatters = {
      'NPR': new Intl.NumberFormat('ne-NP', { style: 'currency', currency: 'NPR' }),
      'USD': new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }),
      'AED': new Intl.NumberFormat('ar-AE', { style: 'currency', currency: 'AED' }),
      'QAR': new Intl.NumberFormat('ar-QA', { style: 'currency', currency: 'QAR' }),
      'SAR': new Intl.NumberFormat('ar-SA', { style: 'currency', currency: 'SAR' }),
      'MYR': new Intl.NumberFormat('ms-MY', { style: 'currency', currency: 'MYR' }),
      'GBP': new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' })
    }
    
    const formatter = formatters[currency] || formatters['USD']
    return formatter.format(amount)
  }

  validateRemittanceData(data) {
    const errors = []
    
    // Sender validation
    if (!data.sender?.firstName) errors.push('Sender first name is required')
    if (!data.sender?.lastName) errors.push('Sender last name is required')
    if (!data.sender?.email) errors.push('Sender email is required')
    if (!data.sender?.phone) errors.push('Sender phone is required')
    
    // Recipient validation
    if (!data.recipient?.firstName) errors.push('Recipient first name is required')
    if (!data.recipient?.lastName) errors.push('Recipient last name is required')
    if (!data.recipient?.phone) errors.push('Recipient phone is required')
    
    // Amount validation
    if (!data.sendAmount || data.sendAmount <= 0) errors.push('Send amount must be greater than 0')
    
    // Purpose validation
    if (!data.purpose) errors.push('Transfer purpose is required')
    
    return {
      isValid: errors.length === 0,
      errors: errors
    }
  }

  getTransferPurposes() {
    return [
      { code: 'family_support', name: 'Family Support' },
      { code: 'education', name: 'Education' },
      { code: 'medical', name: 'Medical Expenses' },
      { code: 'property', name: 'Property Purchase' },
      { code: 'business', name: 'Business Investment' },
      { code: 'savings', name: 'Savings' },
      { code: 'gift', name: 'Gift' },
      { code: 'other', name: 'Other' }
    ]
  }

  getSourceOfFunds() {
    return [
      { code: 'salary', name: 'Salary' },
      { code: 'business_income', name: 'Business Income' },
      { code: 'savings', name: 'Savings' },
      { code: 'investment', name: 'Investment Returns' },
      { code: 'gift', name: 'Gift' },
      { code: 'loan', name: 'Loan' },
      { code: 'other', name: 'Other' }
    ]
  }
}

export default new RemittanceService()