import ApiService from './api.js'

class AuthService {
  constructor() {
    this.currentUser = null
    this.token = localStorage.getItem('authToken')
  }

  // Validate email format
  validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  // Validate Nepal mobile number
  validateNepalMobile(mobile) {
    // Remove country code and spaces/dashes
    const cleanMobile = mobile.replace(/[\s\-\+]/g, '')
    
    // Check if it starts with 977 (Nepal country code)
    if (cleanMobile.startsWith('977')) {
      const localNumber = cleanMobile.substring(3)
      // Nepal mobile numbers are 10 digits starting with 98 or 97
      return /^9[78]\d{8}$/.test(localNumber)
    }
    
    // Check if it's a local number (10 digits starting with 98 or 97)
    return /^9[78]\d{8}$/.test(cleanMobile)
  }

  // Format mobile number with country code
  formatMobileNumber(mobile) {
    const cleanMobile = mobile.replace(/[\s\-\+]/g, '')
    
    if (cleanMobile.startsWith('977')) {
      return `+${cleanMobile}`
    }
    
    if (/^9[78]\d{8}$/.test(cleanMobile)) {
      return `+977${cleanMobile}`
    }
    
    return mobile
  }

  // Determine if input is email or mobile
  getInputType(input) {
    if (this.validateEmail(input)) {
      return 'email'
    } else if (this.validateNepalMobile(input)) {
      return 'mobile'
    }
    return 'invalid'
  }

  // Sign up with email or mobile
  async signUp(userData) {
    try {
      const { identifier, password, fullName, dateOfBirth, agreeToTerms } = userData
      
      const inputType = this.getInputType(identifier)
      if (inputType === 'invalid') {
        throw new Error('Please enter a valid email or Nepal mobile number')
      }

      const signupData = {
        full_name: fullName,
        password,
        date_of_birth: dateOfBirth,
        agree_to_terms: agreeToTerms,
        device_info: this.getDeviceInfo(),
        signup_method: inputType
      }

      if (inputType === 'email') {
        signupData.email = identifier
      } else {
        signupData.mobile = this.formatMobileNumber(identifier)
      }

      const response = await ApiService.post('/auth/signup', signupData)
      
      if (response.success) {
        // Store verification data for OTP step
        localStorage.setItem('pendingVerification', JSON.stringify({
          identifier,
          type: inputType,
          userId: response.user_id
        }))
        
        return {
          success: true,
          message: `Verification code sent to your ${inputType}`,
          requiresVerification: true,
          userId: response.user_id
        }
      }
      
      return response
    } catch (error) {
      console.error('Signup failed:', error)
      throw error
    }
  }

  // Verify OTP for signup
  async verifySignupOTP(otp) {
    try {
      const pendingData = JSON.parse(localStorage.getItem('pendingVerification') || '{}')
      
      const response = await ApiService.post('/auth/verify-signup', {
        user_id: pendingData.userId,
        otp,
        verification_type: pendingData.type
      })
      
      if (response.success) {
        this.token = response.token
        this.currentUser = response.user
        localStorage.setItem('authToken', response.token)
        localStorage.setItem('currentUser', JSON.stringify(response.user))
        localStorage.removeItem('pendingVerification')
        
        return {
          success: true,
          user: response.user,
          token: response.token
        }
      }
      
      return response
    } catch (error) {
      console.error('OTP verification failed:', error)
      throw error
    }
  }

  // Sign in with email or mobile
  async signIn(credentials) {
    try {
      const { identifier, password, rememberMe } = credentials
      
      // Handle demo credentials
      if (identifier === 'demo@nepalpay.com' && password === 'demo123') {
        const demoUser = {
          id: 'demo-user-123',
          full_name: 'Demo User',
          email: 'demo@nepalpay.com',
          mobile: '+977-9841234567',
          kyc_status: 'verified',
          created_at: '2024-01-01T00:00:00Z'
        }
        
        const demoToken = 'demo-token-' + Date.now()
        
        this.token = demoToken
        this.currentUser = demoUser
        localStorage.setItem('authToken', demoToken)
        localStorage.setItem('currentUser', JSON.stringify(demoUser))
        
        return {
          success: true,
          user: demoUser,
          token: demoToken
        }
      }
      
      const inputType = this.getInputType(identifier)
      if (inputType === 'invalid') {
        throw new Error('Please enter a valid email or Nepal mobile number')
      }

      const signinData = {
        password,
        remember_me: rememberMe,
        device_info: this.getDeviceInfo(),
        signin_method: inputType
      }

      if (inputType === 'email') {
        signinData.email = identifier
      } else {
        signinData.mobile = this.formatMobileNumber(identifier)
      }

      const response = await ApiService.post('/auth/signin', signinData)
      
      if (response.success) {
        if (response.requires_2fa) {
          // Store signin data for 2FA step
          localStorage.setItem('pending2FA', JSON.stringify({
            identifier,
            type: inputType,
            sessionId: response.session_id
          }))
          
          return {
            success: true,
            requires2FA: true,
            message: `Verification code sent to your ${inputType}`
          }
        }
        
        this.token = response.token
        this.currentUser = response.user
        localStorage.setItem('authToken', response.token)
        localStorage.setItem('currentUser', JSON.stringify(response.user))
        
        return {
          success: true,
          user: response.user,
          token: response.token
        }
      }
      
      return response
    } catch (error) {
      console.error('Signin failed:', error)
      throw error
    }
  }

  // Verify 2FA for signin
  async verify2FA(otp) {
    try {
      const pendingData = JSON.parse(localStorage.getItem('pending2FA') || '{}')
      
      const response = await ApiService.post('/auth/verify-2fa', {
        session_id: pendingData.sessionId,
        otp,
        verification_type: pendingData.type
      })
      
      if (response.success) {
        this.token = response.token
        this.currentUser = response.user
        localStorage.setItem('authToken', response.token)
        localStorage.setItem('currentUser', JSON.stringify(response.user))
        localStorage.removeItem('pending2FA')
        
        return {
          success: true,
          user: response.user,
          token: response.token
        }
      }
      
      return response
    } catch (error) {
      console.error('2FA verification failed:', error)
      throw error
    }
  }

  // Forgot password
  async forgotPassword(identifier) {
    try {
      const inputType = this.getInputType(identifier)
      if (inputType === 'invalid') {
        throw new Error('Please enter a valid email or Nepal mobile number')
      }

      const resetData = {
        recovery_method: inputType
      }

      if (inputType === 'email') {
        resetData.email = identifier
      } else {
        resetData.mobile = this.formatMobileNumber(identifier)
      }

      const response = await ApiService.post('/auth/forgot-password', resetData)
      
      if (response.success) {
        localStorage.setItem('passwordReset', JSON.stringify({
          identifier,
          type: inputType,
          resetId: response.reset_id
        }))
        
        return {
          success: true,
          message: `Password reset code sent to your ${inputType}`
        }
      }
      
      return response
    } catch (error) {
      console.error('Forgot password failed:', error)
      throw error
    }
  }

  // Reset password with OTP
  async resetPassword(otp, newPassword) {
    try {
      const resetData = JSON.parse(localStorage.getItem('passwordReset') || '{}')
      
      const response = await ApiService.post('/auth/reset-password', {
        reset_id: resetData.resetId,
        otp,
        new_password: newPassword,
        verification_type: resetData.type
      })
      
      if (response.success) {
        localStorage.removeItem('passwordReset')
        return {
          success: true,
          message: 'Password reset successfully'
        }
      }
      
      return response
    } catch (error) {
      console.error('Password reset failed:', error)
      throw error
    }
  }

  // Resend OTP
  async resendOTP(type = 'signup') {
    try {
      let pendingData
      if (type === 'signup') {
        pendingData = JSON.parse(localStorage.getItem('pendingVerification') || '{}')
      } else if (type === '2fa') {
        pendingData = JSON.parse(localStorage.getItem('pending2FA') || '{}')
      } else {
        pendingData = JSON.parse(localStorage.getItem('passwordReset') || '{}')
      }

      const response = await ApiService.post('/auth/resend-otp', {
        identifier: pendingData.identifier,
        type: pendingData.type,
        purpose: type
      })
      
      return response
    } catch (error) {
      console.error('Resend OTP failed:', error)
      throw error
    }
  }

  // Sign out
  async signOut() {
    try {
      if (this.token) {
        await ApiService.post('/auth/signout')
      }
    } catch (error) {
      console.error('Signout API call failed:', error)
    } finally {
      this.token = null
      this.currentUser = null
      localStorage.removeItem('authToken')
      localStorage.removeItem('currentUser')
      localStorage.removeItem('pendingVerification')
      localStorage.removeItem('pending2FA')
      localStorage.removeItem('passwordReset')
    }
  }

  // Check if user is authenticated
  isAuthenticated() {
    return !!this.token && !!this.currentUser
  }

  // Get current user
  getCurrentUser() {
    if (!this.currentUser && localStorage.getItem('currentUser')) {
      this.currentUser = JSON.parse(localStorage.getItem('currentUser'))
    }
    return this.currentUser
  }

  // Update user profile
  async updateProfile(profileData) {
    try {
      const response = await ApiService.put('/auth/profile', profileData)
      
      if (response.success) {
        this.currentUser = { ...this.currentUser, ...response.user }
        localStorage.setItem('currentUser', JSON.stringify(this.currentUser))
      }
      
      return response
    } catch (error) {
      console.error('Profile update failed:', error)
      throw error
    }
  }

  // Change password
  async changePassword(currentPassword, newPassword) {
    try {
      const response = await ApiService.post('/auth/change-password', {
        current_password: currentPassword,
        new_password: newPassword
      })
      
      return response
    } catch (error) {
      console.error('Password change failed:', error)
      throw error
    }
  }

  // Get device info for security
  getDeviceInfo() {
    return {
      user_agent: navigator.userAgent,
      platform: navigator.platform,
      language: navigator.language,
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      screen_resolution: `${screen.width}x${screen.height}`,
      timestamp: new Date().toISOString()
    }
  }

  // Initialize auth state from localStorage
  initializeAuth() {
    const token = localStorage.getItem('authToken')
    const user = localStorage.getItem('currentUser')
    
    if (token && user) {
      this.token = token
      this.currentUser = JSON.parse(user)
      return true
    }
    
    return false
  }
}

export default new AuthService()