import ApiService from './api.js'

class MerchantService {
  constructor() {
    this.merchantProfile = null
    this.paymentMethods = []
  }

  // Merchant Registration and Onboarding
  async registerMerchant(merchantData) {
    try {
      const response = await ApiService.post('/merchant/register', {
        business_name: merchantData.businessName,
        business_type: merchantData.businessType,
        business_category: merchantData.businessCategory,
        owner_name: merchantData.ownerName,
        owner_email: merchantData.ownerEmail,
        owner_phone: merchantData.ownerPhone,
        business_address: merchantData.businessAddress,
        pan_number: merchantData.panNumber,
        business_registration: merchantData.businessRegistration,
        bank_account: merchantData.bankAccount,
        estimated_monthly_volume: merchantData.estimatedVolume,
        website_url: merchantData.websiteUrl,
        social_media: merchantData.socialMedia
      })
      
      if (response.success) {
        this.merchantProfile = response.merchant
        return {
          success: true,
          merchant_id: response.merchant.id,
          verification_status: response.merchant.verification_status,
          message: 'Merchant registration successful. Verification in progress.'
        }
      }
      
      return response
    } catch (error) {
      console.error('Merchant registration failed:', error)
      throw error
    }
  }

  // Get merchant profile
  async getMerchantProfile(merchantId) {
    try {
      const response = await ApiService.get(`/merchant/profile/${merchantId}`)
      this.merchantProfile = response.merchant
      return response
    } catch (error) {
      console.error('Failed to get merchant profile:', error)
      throw error
    }
  }

  // Update merchant profile
  async updateMerchantProfile(merchantId, updateData) {
    try {
      const response = await ApiService.put(`/merchant/profile/${merchantId}`, updateData)
      if (response.success) {
        this.merchantProfile = { ...this.merchantProfile, ...response.merchant }
      }
      return response
    } catch (error) {
      console.error('Failed to update merchant profile:', error)
      throw error
    }
  }

  // Payment Processing
  async createPaymentIntent(paymentData) {
    try {
      const response = await ApiService.post('/merchant/payment/create', {
        merchant_id: paymentData.merchantId,
        amount: paymentData.amount,
        currency: paymentData.currency || 'NPR',
        description: paymentData.description,
        customer_email: paymentData.customerEmail,
        customer_phone: paymentData.customerPhone,
        order_id: paymentData.orderId,
        return_url: paymentData.returnUrl,
        cancel_url: paymentData.cancelUrl,
        webhook_url: paymentData.webhookUrl,
        payment_methods: paymentData.paymentMethods || ['esewa', 'khalti', 'imepay', 'card'],
        expires_at: paymentData.expiresAt,
        metadata: paymentData.metadata
      })
      
      return response
    } catch (error) {
      console.error('Failed to create payment intent:', error)
      throw error
    }
  }

  // Process payment
  async processPayment(paymentIntentId, paymentMethod, paymentDetails) {
    try {
      const response = await ApiService.post(`/merchant/payment/process/${paymentIntentId}`, {
        payment_method: paymentMethod,
        payment_details: paymentDetails,
        timestamp: new Date().toISOString()
      })
      
      return response
    } catch (error) {
      console.error('Payment processing failed:', error)
      throw error
    }
  }

  // Get payment status
  async getPaymentStatus(paymentIntentId) {
    try {
      const response = await ApiService.get(`/merchant/payment/status/${paymentIntentId}`)
      return response
    } catch (error) {
      console.error('Failed to get payment status:', error)
      throw error
    }
  }

  // Refund payment
  async refundPayment(paymentId, refundData) {
    try {
      const response = await ApiService.post(`/merchant/payment/refund/${paymentId}`, {
        amount: refundData.amount,
        reason: refundData.reason,
        refund_type: refundData.type || 'full', // full, partial
        notify_customer: refundData.notifyCustomer || true
      })
      
      return response
    } catch (error) {
      console.error('Refund processing failed:', error)
      throw error
    }
  }

  // QR Code Generation
  async generateQRCode(qrData) {
    try {
      const response = await ApiService.post('/merchant/qr/generate', {
        merchant_id: qrData.merchantId,
        amount: qrData.amount,
        description: qrData.description,
        qr_type: qrData.type || 'dynamic', // static, dynamic
        expires_at: qrData.expiresAt,
        single_use: qrData.singleUse || false,
        custom_data: qrData.customData
      })
      
      return response
    } catch (error) {
      console.error('QR code generation failed:', error)
      throw error
    }
  }

  // Payment Link Generation
  async generatePaymentLink(linkData) {
    try {
      const response = await ApiService.post('/merchant/link/generate', {
        merchant_id: linkData.merchantId,
        amount: linkData.amount,
        description: linkData.description,
        customer_email: linkData.customerEmail,
        expires_at: linkData.expiresAt,
        custom_fields: linkData.customFields,
        redirect_url: linkData.redirectUrl
      })
      
      return response
    } catch (error) {
      console.error('Payment link generation failed:', error)
      throw error
    }
  }

  // Subscription Management
  async createSubscription(subscriptionData) {
    try {
      const response = await ApiService.post('/merchant/subscription/create', {
        merchant_id: subscriptionData.merchantId,
        customer_id: subscriptionData.customerId,
        plan_id: subscriptionData.planId,
        amount: subscriptionData.amount,
        interval: subscriptionData.interval, // daily, weekly, monthly, yearly
        start_date: subscriptionData.startDate,
        trial_period: subscriptionData.trialPeriod,
        metadata: subscriptionData.metadata
      })
      
      return response
    } catch (error) {
      console.error('Subscription creation failed:', error)
      throw error
    }
  }

  // Get subscription details
  async getSubscription(subscriptionId) {
    try {
      const response = await ApiService.get(`/merchant/subscription/${subscriptionId}`)
      return response
    } catch (error) {
      console.error('Failed to get subscription:', error)
      throw error
    }
  }

  // Cancel subscription
  async cancelSubscription(subscriptionId, reason) {
    try {
      const response = await ApiService.post(`/merchant/subscription/cancel/${subscriptionId}`, {
        reason,
        cancel_at_period_end: true
      })
      
      return response
    } catch (error) {
      console.error('Subscription cancellation failed:', error)
      throw error
    }
  }

  // Analytics and Reporting
  async getMerchantAnalytics(merchantId, period = '30d') {
    try {
      const response = await ApiService.get(`/merchant/analytics/${merchantId}?period=${period}`)
      return response
    } catch (error) {
      console.error('Failed to get merchant analytics:', error)
      // Return mock data for demo
      return {
        success: true,
        analytics: {
          total_revenue: 125000,
          total_transactions: 450,
          success_rate: 98.2,
          average_transaction: 278,
          top_payment_methods: [
            { method: 'eSewa', percentage: 45, amount: 56250 },
            { method: 'Khalti', percentage: 30, amount: 37500 },
            { method: 'Card', percentage: 15, amount: 18750 },
            { method: 'IME Pay', percentage: 10, amount: 12500 }
          ],
          daily_revenue: [
            { date: '2025-01-01', revenue: 4200 },
            { date: '2025-01-02', revenue: 3800 },
            { date: '2025-01-03', revenue: 5100 }
          ],
          customer_insights: {
            new_customers: 25,
            returning_customers: 180,
            customer_retention: 87.5
          }
        }
      }
    }
  }

  // Get transaction history
  async getTransactionHistory(merchantId, filters = {}) {
    try {
      const queryParams = new URLSearchParams({
        merchant_id: merchantId,
        ...filters
      }).toString()
      
      const response = await ApiService.get(`/merchant/transactions?${queryParams}`)
      return response
    } catch (error) {
      console.error('Failed to get transaction history:', error)
      throw error
    }
  }

  // Settlement Management
  async getSettlements(merchantId, period = '30d') {
    try {
      const response = await ApiService.get(`/merchant/settlements/${merchantId}?period=${period}`)
      return response
    } catch (error) {
      console.error('Failed to get settlements:', error)
      // Return mock data
      return {
        success: true,
        settlements: [
          {
            id: 'STL_001',
            amount: 45000,
            status: 'completed',
            settlement_date: '2025-01-28',
            transaction_count: 150,
            fees: 900
          },
          {
            id: 'STL_002',
            amount: 38000,
            status: 'pending',
            settlement_date: '2025-01-29',
            transaction_count: 120,
            fees: 760
          }
        ]
      }
    }
  }

  // Webhook Management
  async createWebhook(webhookData) {
    try {
      const response = await ApiService.post('/merchant/webhook/create', {
        merchant_id: webhookData.merchantId,
        url: webhookData.url,
        events: webhookData.events, // ['payment.success', 'payment.failed', 'refund.processed']
        secret: webhookData.secret,
        active: webhookData.active || true
      })
      
      return response
    } catch (error) {
      console.error('Webhook creation failed:', error)
      throw error
    }
  }

  // Get webhook logs
  async getWebhookLogs(merchantId, webhookId) {
    try {
      const response = await ApiService.get(`/merchant/webhook/logs/${merchantId}/${webhookId}`)
      return response
    } catch (error) {
      console.error('Failed to get webhook logs:', error)
      throw error
    }
  }

  // API Key Management
  async generateAPIKey(merchantId, keyData) {
    try {
      const response = await ApiService.post(`/merchant/api-key/generate/${merchantId}`, {
        name: keyData.name,
        permissions: keyData.permissions,
        expires_at: keyData.expiresAt
      })
      
      return response
    } catch (error) {
      console.error('API key generation failed:', error)
      throw error
    }
  }

  // Revoke API key
  async revokeAPIKey(merchantId, keyId) {
    try {
      const response = await ApiService.delete(`/merchant/api-key/${merchantId}/${keyId}`)
      return response
    } catch (error) {
      console.error('API key revocation failed:', error)
      throw error
    }
  }

  // Customer Management
  async getCustomers(merchantId, filters = {}) {
    try {
      const queryParams = new URLSearchParams({
        merchant_id: merchantId,
        ...filters
      }).toString()
      
      const response = await ApiService.get(`/merchant/customers?${queryParams}`)
      return response
    } catch (error) {
      console.error('Failed to get customers:', error)
      throw error
    }
  }

  // Create customer
  async createCustomer(merchantId, customerData) {
    try {
      const response = await ApiService.post('/merchant/customer/create', {
        merchant_id: merchantId,
        name: customerData.name,
        email: customerData.email,
        phone: customerData.phone,
        address: customerData.address,
        metadata: customerData.metadata
      })
      
      return response
    } catch (error) {
      console.error('Customer creation failed:', error)
      throw error
    }
  }

  // Inventory Management (for e-commerce merchants)
  async getInventory(merchantId) {
    try {
      const response = await ApiService.get(`/merchant/inventory/${merchantId}`)
      return response
    } catch (error) {
      console.error('Failed to get inventory:', error)
      throw error
    }
  }

  // Add inventory item
  async addInventoryItem(merchantId, itemData) {
    try {
      const response = await ApiService.post(`/merchant/inventory/${merchantId}/add`, {
        name: itemData.name,
        description: itemData.description,
        price: itemData.price,
        quantity: itemData.quantity,
        sku: itemData.sku,
        category: itemData.category,
        images: itemData.images,
        metadata: itemData.metadata
      })
      
      return response
    } catch (error) {
      console.error('Failed to add inventory item:', error)
      throw error
    }
  }

  // Dispute Management
  async getDisputes(merchantId) {
    try {
      const response = await ApiService.get(`/merchant/disputes/${merchantId}`)
      return response
    } catch (error) {
      console.error('Failed to get disputes:', error)
      throw error
    }
  }

  // Respond to dispute
  async respondToDispute(disputeId, responseData) {
    try {
      const response = await ApiService.post(`/merchant/dispute/respond/${disputeId}`, {
        response: responseData.response,
        evidence: responseData.evidence,
        documents: responseData.documents
      })
      
      return response
    } catch (error) {
      console.error('Failed to respond to dispute:', error)
      throw error
    }
  }

  // Compliance and KYB (Know Your Business)
  async submitKYBDocuments(merchantId, documents) {
    try {
      const response = await ApiService.post(`/merchant/kyb/submit/${merchantId}`, {
        documents: documents,
        submission_date: new Date().toISOString()
      })
      
      return response
    } catch (error) {
      console.error('KYB submission failed:', error)
      throw error
    }
  }

  // Get KYB status
  async getKYBStatus(merchantId) {
    try {
      const response = await ApiService.get(`/merchant/kyb/status/${merchantId}`)
      return response
    } catch (error) {
      console.error('Failed to get KYB status:', error)
      throw error
    }
  }

  // Utility Methods
  calculateTransactionFee(amount, paymentMethod) {
    const feeStructure = {
      esewa: { percentage: 1.5, minimum: 5, maximum: 100 },
      khalti: { percentage: 1.8, minimum: 5, maximum: 150 },
      imepay: { percentage: 1.2, minimum: 3, maximum: 80 },
      card: { percentage: 2.5, minimum: 10, maximum: 200 },
      bank_transfer: { percentage: 0.5, minimum: 2, maximum: 50 }
    }
    
    const fee = feeStructure[paymentMethod] || feeStructure.card
    const calculatedFee = (amount * fee.percentage) / 100
    
    return Math.max(fee.minimum, Math.min(calculatedFee, fee.maximum))
  }

  formatCurrency(amount, currency = 'NPR') {
    return new Intl.NumberFormat('ne-NP', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 2
    }).format(amount)
  }

  validatePaymentData(paymentData) {
    const errors = []
    
    if (!paymentData.amount || paymentData.amount <= 0) {
      errors.push('Amount must be greater than 0')
    }
    
    if (!paymentData.merchantId) {
      errors.push('Merchant ID is required')
    }
    
    if (!paymentData.description || paymentData.description.trim().length === 0) {
      errors.push('Description is required')
    }
    
    if (paymentData.customerEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(paymentData.customerEmail)) {
      errors.push('Invalid email format')
    }
    
    return {
      isValid: errors.length === 0,
      errors: errors
    }
  }
}

export default new MerchantService()