import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, Mail, Phone, User, AlertCircle, CheckCircle } from 'lucide-react'
import AuthService from '../services/authService'
import NotificationService from '../services/notificationService'

const SignIn = () => {
  const navigate = useNavigate()
  const [step, setStep] = useState(1) // 1: Credentials, 2: 2FA Verification
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [otp, setOtp] = useState(['', '', '', '', '', ''])
  const [resendTimer, setResendTimer] = useState(0)

  const [formData, setFormData] = useState({
    identifier: '',
    password: '',
    rememberMe: false
  })

  const [errors, setErrors] = useState({})
  const [identifierType, setIdentifierType] = useState('')

  // Handle input changes
  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }))
    }

    // Detect identifier type
    if (field === 'identifier') {
      const type = AuthService.getInputType(value)
      setIdentifierType(type)
    }
  }

  // Validate form
  const validateForm = () => {
    const newErrors = {}

    // Validate identifier
    const inputType = AuthService.getInputType(formData.identifier)
    if (!formData.identifier) {
      newErrors.identifier = 'Email or mobile number is required'
    } else if (inputType === 'invalid') {
      newErrors.identifier = 'Please enter a valid email or Nepal mobile number (+977)'
    }

    // Validate password
    if (!formData.password) {
      newErrors.password = 'Password is required'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    setLoading(true)
    try {
      const result = await AuthService.signIn(formData)
      
      if (result.success) {
        if (result.requires2FA) {
          setStep(2)
          startResendTimer()
          NotificationService.showNotification('2FA Required', {
            body: result.message
          })
        } else {
          NotificationService.showNotification('Welcome Back!', {
            body: `Signed in successfully as ${result.user.full_name}`
          })
          navigate('/dashboard')
        }
      }
    } catch (error) {
      setErrors({ submit: error.message || 'Sign in failed. Please check your credentials.' })
    } finally {
      setLoading(false)
    }
  }

  // Handle OTP input
  const handleOtpChange = (index, value) => {
    if (value.length > 1) return // Prevent multiple characters
    
    const newOtp = [...otp]
    newOtp[index] = value
    setOtp(newOtp)

    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`)
      if (nextInput) nextInput.focus()
    }
  }

  // Handle 2FA verification
  const handle2FASubmit = async (e) => {
    e.preventDefault()
    
    const otpString = otp.join('')
    if (otpString.length !== 6) {
      setErrors({ otp: 'Please enter the complete 6-digit code' })
      return
    }

    setLoading(true)
    try {
      const result = await AuthService.verify2FA(otpString)
      
      if (result.success) {
        NotificationService.showNotification('Welcome Back!', {
          body: `Signed in successfully as ${result.user.full_name}`
        })
        navigate('/dashboard')
      }
    } catch (error) {
      setErrors({ otp: error.message || 'Invalid verification code' })
    } finally {
      setLoading(false)
    }
  }

  // Resend OTP
  const handleResendOtp = async () => {
    if (resendTimer > 0) return

    setLoading(true)
    try {
      await AuthService.resendOTP('2fa')
      startResendTimer()
      NotificationService.showNotification('Code Sent', {
        body: 'New verification code has been sent'
      })
    } catch (error) {
      setErrors({ otp: 'Failed to resend code. Please try again.' })
    } finally {
      setLoading(false)
    }
  }

  // Start resend timer
  const startResendTimer = () => {
    setResendTimer(60)
    const timer = setInterval(() => {
      setResendTimer(prev => {
        if (prev <= 1) {
          clearInterval(timer)
          return 0
        }
        return prev - 1
      })
    }, 1000)
  }

  // Get identifier icon
  const getIdentifierIcon = () => {
    if (identifierType === 'email') return <Mail size={20} className="text-gray-400" />
    if (identifierType === 'mobile') return <Phone size={20} className="text-gray-400" />
    return <User size={20} className="text-gray-400" />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center space-x-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-xl">N</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">NepalPay</h1>
              <p className="text-sm text-gray-500 -mt-1">Digital Finance</p>
            </div>
          </Link>
          
          {step === 1 ? (
            <>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h2>
              <p className="text-gray-600">Sign in to your NepalPay account</p>
            </>
          ) : (
            <>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Two-Factor Authentication</h2>
              <p className="text-gray-600">
                Enter the 6-digit code sent to your {identifierType === 'email' ? 'email' : 'mobile number'}
              </p>
            </>
          )}
        </div>

        {/* Sign In Form */}
        {step === 1 && (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="bg-white rounded-2xl shadow-lg p-8 space-y-6">
              {/* Identifier Input */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email or Mobile Number
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    {getIdentifierIcon()}
                  </div>
                  <input
                    type="text"
                    value={formData.identifier}
                    onChange={(e) => handleInputChange('identifier', e.target.value)}
                    className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
                      errors.identifier ? 'border-red-300' : 'border-gray-300'
                    }`}
                    placeholder="email@example.com or +977-98XXXXXXXX"
                  />
                  {identifierType === 'email' && (
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                      <CheckCircle className="text-green-500" size={16} />
                    </div>
                  )}
                  {identifierType === 'mobile' && (
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                      <CheckCircle className="text-green-500" size={16} />
                    </div>
                  )}
                </div>
                {errors.identifier && (
                  <p className="mt-1 text-sm text-red-600 flex items-center">
                    <AlertCircle size={16} className="mr-1" />
                    {errors.identifier}
                  </p>
                )}
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={formData.password}
                    onChange={(e) => handleInputChange('password', e.target.value)}
                    className={`w-full px-4 py-3 pr-10 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
                      errors.password ? 'border-red-300' : 'border-gray-300'
                    }`}
                    placeholder="Enter your password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  >
                    {showPassword ? (
                      <EyeOff className="text-gray-400 hover:text-gray-600" size={20} />
                    ) : (
                      <Eye className="text-gray-400 hover:text-gray-600" size={20} />
                    )}
                  </button>
                </div>
                {errors.password && (
                  <p className="mt-1 text-sm text-red-600 flex items-center">
                    <AlertCircle size={16} className="mr-1" />
                    {errors.password}
                  </p>
                )}
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between">
                <label className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={formData.rememberMe}
                    onChange={(e) => handleInputChange('rememberMe', e.target.checked)}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <span className="text-sm text-gray-600">Remember me</span>
                </label>
                <Link 
                  to="/forgot-password" 
                  className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                >
                  Forgot password?
                </Link>
              </div>

              {/* Submit Error */}
              {errors.submit && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                  <p className="text-sm text-red-600 flex items-center">
                    <AlertCircle size={16} className="mr-2" />
                    {errors.submit}
                  </p>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-3 px-4 rounded-lg transition-colors"
              >
                {loading ? 'Signing In...' : 'Sign In'}
              </button>
            </div>
          </form>
        )}

        {/* 2FA Verification */}
        {step === 2 && (
          <form onSubmit={handle2FASubmit} className="space-y-6">
            <div className="bg-white rounded-2xl shadow-lg p-8 space-y-6">
              {/* OTP Input */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-4 text-center">
                  Enter Verification Code
                </label>
                <div className="flex justify-center space-x-3">
                  {otp.map((digit, index) => (
                    <input
                      key={index}
                      id={`otp-${index}`}
                      type="text"
                      maxLength="1"
                      value={digit}
                      onChange={(e) => handleOtpChange(index, e.target.value)}
                      className="w-12 h-12 text-center text-xl font-semibold border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  ))}
                </div>
                {errors.otp && (
                  <p className="mt-3 text-sm text-red-600 text-center flex items-center justify-center">
                    <AlertCircle size={16} className="mr-1" />
                    {errors.otp}
                  </p>
                )}
              </div>

              {/* Resend Code */}
              <div className="text-center">
                <p className="text-sm text-gray-600 mb-2">Didn't receive the code?</p>
                <button
                  type="button"
                  onClick={handleResendOtp}
                  disabled={resendTimer > 0 || loading}
                  className="text-blue-600 hover:text-blue-700 font-medium text-sm disabled:text-gray-400"
                >
                  {resendTimer > 0 ? `Resend in ${resendTimer}s` : 'Resend Code'}
                </button>
              </div>

              {/* Back to Sign In */}
              <div className="text-center">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-sm text-gray-600 hover:text-gray-700"
                >
                  ← Back to Sign In
                </button>
              </div>

              {/* Verify Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-3 px-4 rounded-lg transition-colors"
              >
                {loading ? 'Verifying...' : 'Verify & Sign In'}
              </button>
            </div>
          </form>
        )}

        {/* Sign Up Link */}
        <div className="text-center mt-6">
          <p className="text-gray-600">
            Don't have an account?{' '}
            <Link to="/signup" className="text-blue-600 hover:text-blue-700 font-medium">
              Create Account
            </Link>
          </p>
        </div>

        {/* Quick Demo Access */}
        <div className="text-center mt-4">
          <p className="text-xs text-gray-500">
            Demo Access: Use{' '}
            <code className="bg-gray-100 px-1 rounded">demo@nepalpay.com</code> / <code className="bg-gray-100 px-1 rounded">demo123</code>
          </p>
        </div>
      </div>
    </div>
  )
}

export default SignIn