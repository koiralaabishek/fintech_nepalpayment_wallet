import ApiService from './api.js'

class NotificationService {
  constructor() {
    this.permission = null
    this.registration = null
    this.isSupported = 'serviceWorker' in navigator && 'PushManager' in window
  }

  // Initialize push notifications (disabled in demo mode)
  async initialize() {
    // Skip notification initialization in demo mode
    const token = localStorage.getItem('authToken')
    if (token && token.startsWith('demo-token')) {
      console.log('Demo mode: Skipping notification initialization')
      return true
    }

    if (!this.isSupported) {
      console.warn('Push notifications are not supported')
      return false
    }

    // Skip notification permission request in demo to avoid browser prompts
    console.log('Demo mode: Notifications disabled to prevent permission prompts')
    return false

    // Original initialization code (commented out for demo)
    /*
    try {
      // Request notification permission
      this.permission = await Notification.requestPermission()
      
      if (this.permission === 'granted') {
        // Register service worker
        this.registration = await navigator.serviceWorker.register('/sw.js')
        console.log('Service Worker registered successfully')
        
        // Subscribe to push notifications
        await this.subscribeToPush()
        return true
      } else {
        console.warn('Notification permission denied')
        return false
      }
    } catch (error) {
      console.error('Failed to initialize notifications:', error)
      return false
    }
    */
  }

  // Subscribe to push notifications
  async subscribeToPush() {
    try {
      const subscription = await this.registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: this.urlBase64ToUint8Array(
          import.meta.env.VITE_VAPID_PUBLIC_KEY || 'your-vapid-public-key'
        )
      })

      // Send subscription to server
      await ApiService.post('/notifications/subscribe', {
        subscription: subscription.toJSON()
      })

      console.log('Push subscription successful')
      return subscription
    } catch (error) {
      console.error('Failed to subscribe to push notifications:', error)
      throw error
    }
  }

  // Show local notification (demo mode uses console logs)
  showNotification(title, options = {}) {
    const token = localStorage.getItem('authToken')
    
    // In demo mode, just log the notification instead of showing browser notification
    if (token && token.startsWith('demo-token')) {
      console.log(`📱 Demo Notification: ${title}`, options.body || '')
      return null
    }

    if (this.permission === 'granted') {
      const notification = new Notification(title, {
        icon: '/icon-192x192.png',
        badge: '/badge-72x72.png',
        ...options
      })

      // Auto close after 5 seconds
      setTimeout(() => {
        notification.close()
      }, 5000)

      return notification
    }
  }

  // Show transaction notification
  showTransactionNotification(transaction) {
    const { type, amount, status, recipient } = transaction
    
    let title, body, icon
    
    switch (type) {
      case 'payment_sent':
        title = 'Payment Sent'
        body = `NPR ${amount.toLocaleString()} sent to ${recipient}`
        icon = '💸'
        break
      case 'payment_received':
        title = 'Payment Received'
        body = `NPR ${amount.toLocaleString()} received from ${recipient}`
        icon = '💰'
        break
      case 'loan_approved':
        title = 'Loan Approved'
        body = `Your loan of NPR ${amount.toLocaleString()} has been approved`
        icon = '✅'
        break
      case 'loan_disbursed':
        title = 'Loan Disbursed'
        body = `NPR ${amount.toLocaleString()} has been credited to your account`
        icon = '🏦'
        break
      case 'payment_reminder':
        title = 'Payment Reminder'
        body = `Loan payment of NPR ${amount.toLocaleString()} is due soon`
        icon = '⏰'
        break
      default:
        title = 'Transaction Update'
        body = `Transaction status: ${status}`
        icon = '📱'
    }

    this.showNotification(title, {
      body,
      icon: `/icons/${icon}.png`,
      tag: `transaction-${transaction.id}`,
      data: transaction,
      actions: [
        {
          action: 'view',
          title: 'View Details'
        }
      ]
    })
  }

  // Show security alert
  showSecurityAlert(alert) {
    this.showNotification('Security Alert', {
      body: alert.message,
      icon: '/icons/security.png',
      tag: 'security-alert',
      requireInteraction: true,
      actions: [
        {
          action: 'review',
          title: 'Review'
        },
        {
          action: 'dismiss',
          title: 'Dismiss'
        }
      ]
    })
  }

  // Send notification preferences to server
  async updateNotificationPreferences(preferences) {
    try {
      return await ApiService.put('/notifications/preferences', preferences)
    } catch (error) {
      console.error('Failed to update notification preferences:', error)
      throw error
    }
  }

  // Get notification history
  async getNotificationHistory() {
    try {
      return await ApiService.get('/notifications/history')
    } catch (error) {
      console.error('Failed to get notification history:', error)
      throw error
    }
  }

  // Mark notification as read
  async markAsRead(notificationId) {
    try {
      return await ApiService.put(`/notifications/${notificationId}/read`)
    } catch (error) {
      console.error('Failed to mark notification as read:', error)
      throw error
    }
  }

  // Utility function to convert VAPID key
  urlBase64ToUint8Array(base64String) {
    const padding = '='.repeat((4 - base64String.length % 4) % 4)
    const base64 = (base64String + padding)
      .replace(/-/g, '+')
      .replace(/_/g, '/')

    const rawData = window.atob(base64)
    const outputArray = new Uint8Array(rawData.length)

    for (let i = 0; i < rawData.length; ++i) {
      outputArray[i] = rawData.charCodeAt(i)
    }
    return outputArray
  }

  // Check if notifications are supported
  isNotificationSupported() {
    return this.isSupported
  }

  // Get current permission status
  getPermissionStatus() {
    return this.permission
  }
}

export default new NotificationService()