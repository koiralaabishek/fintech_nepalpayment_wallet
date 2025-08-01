import ApiService from './api.js'

// Wallet Provider APIs Integration
class WalletService {
  // eSewa Integration
  async eSewaPayment(amount, productId, productName) {
    try {
      const response = await ApiService.post('/wallets/esewa/payment', {
        amount,
        product_delivery_charge: 0,
        product_service_charge: 0,
        product_code: productId,
        product_name: productName,
        success_url: `${window.location.origin}/payment/success`,
        failure_url: `${window.location.origin}/payment/failure`,
      })
      
      // Redirect to eSewa payment gateway
      if (response.payment_url) {
        window.location.href = response.payment_url
      }
      
      return response
    } catch (error) {
      console.error('eSewa payment failed:', error)
      throw error
    }
  }

  async eSewaVerifyPayment(oid, amt, refId) {
    return await ApiService.post('/wallets/esewa/verify', {
      oid,
      amt,
      rid: refId
    })
  }

  // Khalti Integration
  async khaltiPayment(amount, productId, productName) {
    try {
      const response = await ApiService.post('/wallets/khalti/payment', {
        return_url: `${window.location.origin}/payment/success`,
        website_url: window.location.origin,
        amount: amount * 100, // Khalti expects amount in paisa
        purchase_order_id: productId,
        purchase_order_name: productName,
      })
      
      if (response.payment_url) {
        window.location.href = response.payment_url
      }
      
      return response
    } catch (error) {
      console.error('Khalti payment failed:', error)
      throw error
    }
  }

  async khaltiVerifyPayment(pidx) {
    return await ApiService.post('/wallets/khalti/verify', { pidx })
  }

  // IME Pay Integration
  async imePayPayment(amount, productId, productName) {
    try {
      const response = await ApiService.post('/wallets/imepay/payment', {
        Amount: amount,
        RefId: productId,
        ReferenceId: productId,
        TokenId: productName,
        TransactionId: `TXN_${Date.now()}`,
        Msisdn: '', // Will be filled by user
      })
      
      return response
    } catch (error) {
      console.error('IME Pay payment failed:', error)
      throw error
    }
  }

  // PrabhuPay Integration
  async prabhuPayPayment(amount, productId) {
    try {
      const response = await ApiService.post('/wallets/prabhupay/payment', {
        amount,
        merchant_id: import.meta.env.VITE_PRABHUPAY_MERCHANT_ID,
        order_id: productId,
        return_url: `${window.location.origin}/payment/success`,
        cancel_url: `${window.location.origin}/payment/cancel`,
      })
      
      return response
    } catch (error) {
      console.error('PrabhuPay payment failed:', error)
      throw error
    }
  }

  // Generic wallet balance check
  async getWalletBalance(walletType) {
    try {
      return await ApiService.get(`/wallets/${walletType}/balance`)
    } catch (error) {
      console.error(`Failed to get ${walletType} balance:`, error)
      throw error
    }
  }

  // Get all connected wallets
  async getConnectedWallets() {
    try {
      return await ApiService.get('/wallets/connected')
    } catch (error) {
      console.error('Failed to get connected wallets:', error)
      throw error
    }
  }

  // Connect a new wallet
  async connectWallet(walletType, credentials) {
    try {
      return await ApiService.post(`/wallets/${walletType}/connect`, credentials)
    } catch (error) {
      console.error(`Failed to connect ${walletType}:`, error)
      throw error
    }
  }

  // Send money between wallets
  async sendMoney(fromWallet, toWallet, amount, recipientId) {
    try {
      return await ApiService.post('/wallets/transfer', {
        from_wallet: fromWallet,
        to_wallet: toWallet,
        amount,
        recipient_id: recipientId,
        transaction_id: `TXN_${Date.now()}`,
      })
    } catch (error) {
      console.error('Money transfer failed:', error)
      throw error
    }
  }

  // Cross-platform money transfer (NepalPay to other services)
  async sendToExternalService(fromWallet, toService, amount, recipientDetails) {
    try {
      return await ApiService.post('/wallets/external-transfer', {
        from_wallet: fromWallet,
        to_service: toService,
        amount,
        recipient_details: recipientDetails,
        transaction_id: `EXT_${Date.now()}`,
        transfer_type: 'outgoing'
      })
    } catch (error) {
      console.error('External transfer failed:', error)
      throw error
    }
  }

  // Receive money from external services
  async receiveFromExternalService(toWallet, fromService, amount, senderDetails) {
    try {
      return await ApiService.post('/wallets/external-receive', {
        to_wallet: toWallet,
        from_service: fromService,
        amount,
        sender_details: senderDetails,
        transaction_id: `RCV_${Date.now()}`,
        transfer_type: 'incoming'
      })
    } catch (error) {
      console.error('External receive failed:', error)
      throw error
    }
  }

  // Generate payment request (QR code or link)
  async generatePaymentRequest(amount, description, expiryMinutes = 30) {
    try {
      return await ApiService.post('/wallets/payment-request', {
        amount,
        description,
        expiry_minutes: expiryMinutes,
        request_id: `REQ_${Date.now()}`,
        qr_enabled: true,
        link_enabled: true
      })
    } catch (error) {
      console.error('Payment request generation failed:', error)
      throw error
    }
  }

  // Process incoming payment from QR/link
  async processIncomingPayment(requestId, payerWallet, payerDetails) {
    try {
      return await ApiService.post('/wallets/process-payment', {
        request_id: requestId,
        payer_wallet: payerWallet,
        payer_details: payerDetails,
        transaction_id: `PAY_${Date.now()}`
      })
    } catch (error) {
      console.error('Payment processing failed:', error)
      throw error
    }
  }

  // Get supported external services
  async getSupportedServices() {
    try {
      return await ApiService.get('/wallets/supported-services')
    } catch (error) {
      console.error('Failed to get supported services:', error)
      // Return mock data for demo
      return [
        {
          id: 'fonepay',
          name: 'FonePay',
          logo: '📱',
          type: 'wallet',
          supported_operations: ['send', 'receive'],
          fees: { send: 0, receive: 0 }
        },
        {
          id: 'connectips',
          name: 'ConnectIPS',
          logo: '🏦',
          type: 'bank_transfer',
          supported_operations: ['send', 'receive'],
          fees: { send: 10, receive: 0 }
        },
        {
          id: 'nchl',
          name: 'NCHL ePay',
          logo: '💳',
          type: 'bank_gateway',
          supported_operations: ['send', 'receive'],
          fees: { send: 5, receive: 0 }
        },
        {
          id: 'smartchoice',
          name: 'SmartChoice',
          logo: '🔷',
          type: 'wallet',
          supported_operations: ['send', 'receive'],
          fees: { send: 0, receive: 0 }
        }
      ]
    }
  }

  // Check transaction status across services
  async checkCrossServiceTransaction(transactionId) {
    try {
      return await ApiService.get(`/wallets/transaction-status/${transactionId}`)
    } catch (error) {
      console.error('Failed to check transaction status:', error)
      throw error
    }
  }

  // Bill payment
  async payBill(billType, amount, accountNumber, walletType) {
    try {
      return await ApiService.post('/wallets/bill-payment', {
        bill_type: billType,
        amount,
        account_number: accountNumber,
        wallet_type: walletType,
        transaction_id: `BILL_${Date.now()}`,
      })
    } catch (error) {
      console.error('Bill payment failed:', error)
      throw error
    }
  }

  // Mobile recharge
  async mobileRecharge(phoneNumber, amount, operator, walletType) {
    try {
      return await ApiService.post('/wallets/mobile-recharge', {
        phone_number: phoneNumber,
        amount,
        operator,
        wallet_type: walletType,
        transaction_id: `RECHARGE_${Date.now()}`,
      })
    } catch (error) {
      console.error('Mobile recharge failed:', error)
      throw error
    }
  }
}

export default new WalletService()