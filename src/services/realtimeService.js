// Real-time Transaction Processing Service
class RealtimeService {
  constructor() {
    this.ws = null
    this.reconnectAttempts = 0
    this.maxReconnectAttempts = 5
    this.reconnectInterval = 5000
    this.listeners = new Map()
  }

  // Connect to WebSocket server (disabled in demo mode)
  connect() {
    // Skip WebSocket connection in demo mode to avoid connection errors
    const token = localStorage.getItem('authToken')
    
    // Check if we're in demo mode
    if (token && token.startsWith('demo-token')) {
      console.log('Demo mode: Skipping WebSocket connection')
      this.emit('connected')
      return
    }
    
    // Skip connection if no backend is available
    console.log('Demo mode: WebSocket connection disabled')
    return
    
    // Original connection code (commented out for demo)
    /*
    const wsUrl = import.meta.env.VITE_WS_URL || 'ws://localhost:3001/ws'
    
    try {
      this.ws = new WebSocket(`${wsUrl}?token=${token}`)
      
      this.ws.onopen = () => {
        console.log('WebSocket connected')
        this.reconnectAttempts = 0
        this.emit('connected')
      }
      
      this.ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data)
          this.handleMessage(data)
        } catch (error) {
          console.error('Failed to parse WebSocket message:', error)
        }
      }
      
      this.ws.onclose = () => {
        console.log('WebSocket disconnected')
        this.emit('disconnected')
        this.attemptReconnect()
      }
      
      this.ws.onerror = (error) => {
        console.error('WebSocket error:', error)
        this.emit('error', error)
      }
      
    } catch (error) {
      console.error('Failed to connect to WebSocket:', error)
    }
    */
  }

  // Handle incoming messages
  handleMessage(data) {
    const { type, payload } = data
    
    switch (type) {
      case 'transaction_update':
        this.emit('transactionUpdate', payload)
        break
      case 'balance_update':
        this.emit('balanceUpdate', payload)
        break
      case 'loan_status_update':
        this.emit('loanStatusUpdate', payload)
        break
      case 'payment_notification':
        this.emit('paymentNotification', payload)
        break
      case 'security_alert':
        this.emit('securityAlert', payload)
        break
      default:
        console.log('Unknown message type:', type)
    }
  }

  // Send message to server
  send(type, payload) {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify({ type, payload }))
    } else {
      console.warn('WebSocket not connected')
    }
  }

  // Subscribe to real-time updates
  subscribe(userId) {
    this.send('subscribe', { user_id: userId })
  }

  // Unsubscribe from updates
  unsubscribe(userId) {
    this.send('unsubscribe', { user_id: userId })
  }

  // Track transaction in real-time
  trackTransaction(transactionId) {
    this.send('track_transaction', { transaction_id: transactionId })
  }

  // Attempt to reconnect
  attemptReconnect() {
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++
      console.log(`Attempting to reconnect... (${this.reconnectAttempts}/${this.maxReconnectAttempts})`)
      
      setTimeout(() => {
        this.connect()
      }, this.reconnectInterval)
    } else {
      console.error('Max reconnection attempts reached')
      this.emit('maxReconnectAttemptsReached')
    }
  }

  // Event listener management
  on(event, callback) {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, [])
    }
    this.listeners.get(event).push(callback)
  }

  off(event, callback) {
    if (this.listeners.has(event)) {
      const callbacks = this.listeners.get(event)
      const index = callbacks.indexOf(callback)
      if (index > -1) {
        callbacks.splice(index, 1)
      }
    }
  }

  emit(event, data) {
    if (this.listeners.has(event)) {
      this.listeners.get(event).forEach(callback => {
        try {
          callback(data)
        } catch (error) {
          console.error('Error in event callback:', error)
        }
      })
    }
  }

  // Disconnect WebSocket
  disconnect() {
    if (this.ws) {
      this.ws.close()
      this.ws = null
    }
  }

  // Get connection status
  isConnected() {
    return this.ws && this.ws.readyState === WebSocket.OPEN
  }
}

export default new RealtimeService()