import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, Phone, User, Eye, EyeOff, AlertCircle, CheckCircle, ArrowLeft } from 'lucide-react'
import AuthService from '../services/authService'
import NotificationService from '../services/notificationService'

const ForgotPassword = () => {
  const navigate = useNavigate()
  const [step, setStep] = useState(1) // 1: Enter identifier, 2: Enter OTP, 3: Reset password
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [otp, setOtp] = useState(['', '', '', '', '', ''])
  const [resendTimer, setResendTimer] = useState(0)

  const [formData, setFormData] = useState({
    identifier: '',
    newPassword: '',
    confirmPassword: ''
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

  // Validate identifier
  const validateIdentifier = () => {
    const newErrors = {}

    const inputType = AuthService.getInputType(formData.identifier)
    if (!formData.identifier) {
      newErrors.identifier = 'Email or mobile number is required'
    } else if (inputType === 'invalid') {
      newErrors.identifier = 'Please enter a valid email or Nepal mobile number (+977)'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // Validate password reset
  const validatePasswordReset = () => {
    const newErrors = {}

    if (!formData.newPassword) {
      newErrors.newPassword = 'New password is required'
    } else if (formData.newPassword.length < 8) {
      newErrors.newPassword = 'Password must be at least 8 characters'
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.newPassword)) {
      newErrors.newPassword = 'Password must contain uppercase, lowercase, and number'
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your new password'
    } else if (formData.newPassword !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // Handle forgot password request
  const handleForgotPassword = async (e) => {
    e.preventDefault()
    
    if (!validateIdentifier()) {
      return
    }

    setLoading(true)
    try {
      const result = await AuthService.forgotPassword(formData.identifier)
      
      if (result.success) {
        setStep(2)
        startResendTimer()
        NotificationService.showNotification('Reset Code Sent', {
          body: result.message
        })
      }
    } catch (error) {
      setErrors({ submit: error.message || 'Failed to send reset code. Please try again.' })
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

  // Handle OTP verification
  const handleOtpSubmit = async (e) => {
    e.preventDefault()
    
    const otpString = otp.join('')
    if (otpString.length !== 6) {
      setErrors({ otp: 'Please enter the complete 6-digit code' })
      return
    }

    setStep(3)
    setErrors({})
  }

  // Handle password reset
  const handlePasswordReset = async (e) => {
    e.preventDefault()
    
    if (!validatePasswordReset()) {
      return
    }

    setLoading(true)
    try {
      const otpString = otp.join('')
      const result = await AuthService.resetPassword(otpString, formData.newPassword)
      
      if (result.success) {
        NotificationService.showNotification('Password Reset', {
          body: 'Your password has been reset successfully'
        })
        navigate('/signin')
      }
    } catch (error) {
      setErrors({ submit: error.message || 'Failed to reset password. Please try again.' })
    } finally {
      setLoading(false)
    }
  }

  // Resend OTP
  const handleResendOtp = async () => {
    if (resendTimer > 0) return

    setLoading(true)
    try {
      await AuthService.resendOTP('reset')
      startResendTimer()
      NotificationService.showNotification('Code Sent', {
        body: 'New reset code has been sent'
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
          
          {step === 1 && (
            <>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Forgot Password</h2>
              <p className="text-gray-600">Enter your email or mobile number to reset your password</p>
            </>
          )}
          {step === 2 && (
            <>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Enter Reset Code</h2>
              <p className="text-gray-600">
                Enter the 6-digit code sent to your {identifierType === 'email' ? 'email' : 'mobile number'}
              </p>
            </>
          )}
          {step === 3 && (
            <>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Create New Password</h2>
              <p className="text-gray-600">Enter your new password</p>
            </>
          )}
        </div>

        {/* Step 1: Enter Identifier */}
        {step === 1 && (
          <form onSubmit={handleForgotPassword} className="space-y-6">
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
                {loading ? 'Sending Reset Code...' : 'Send Reset Code'}
              </button>
            </div>
          </form>
        )}

        {/* Step 2: Enter OTP */}
        {step === 2 && (
          <form onSubmit={handleOtpSubmit} className="space-y-6">
            <div className="bg-white rounded-2xl shadow-lg p-8 space-y-6">
              {/* Back Button */}
              <button
                type="button"
                onClick={() => setStep(1)}
                className="flex items-center text-blue-600 hover:text-blue-700 font-medium text-sm"
              >
                <ArrowLeft size={16} className="mr-1" />
                Back
              </button>

              {/* OTP Input */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-4 text-center">
                  Enter Reset Code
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

              {/* Continue Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-3 px-4 rounded-lg transition-colors"
              >
                Continue
              </button>
            </div>
          </form>
        )}

        {/* Step 3: Reset Password */}
        {step === 3 && (
          <form onSubmit={handlePasswordReset} className="space-y-6">
            <div className="bg-white rounded-2xl shadow-lg p-8 space-y-6">
              {/* Back Button */}
              <button
                type="button"
                onClick={() => setStep(2)}
                className="flex items-center text-blue-600 hover:text-blue-700 font-medium text-sm"
              >
                <ArrowLeft size={16} className="mr-1" />
                Back
              </button>

              {/* New Password */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  New Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={formData.newPassword}
                    onChange={(e) => handleInputChange('newPassword', e.target.value)}
                    className={`w-full px-4 py-3 pr-10 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
                      errors.newPassword ? 'border-red-300' : 'border-gray-300'
                    }`}
                    placeholder="Create a strong password"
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
                {errors.newPassword && (
                  <p className="mt-1 text-sm text-red-600 flex items-center">
                    <AlertCircle size={16} className="mr-1" />
                    {errors.newPassword}
                  </p>
                )}
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Confirm New Password
                </label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={formData.confirmPassword}
                    onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                    className={`w-full px-4 py-3 pr-10 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
                      errors.confirmPassword ? 'border-red-300' : 'border-gray-300'
                    }`}
                    placeholder="Confirm your new password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="text-gray-400 hover:text-gray-600" size={20} />
                    ) : (
                      <Eye className="text-gray-400 hover:text-gray-600" size={20} />
                    )}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <p className="mt-1 text-sm text-red-600 flex items-center">
                    <AlertCircle size={16} className="mr-1" />
                    {errors.confirmPassword}
                  </p>
                )}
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

              {/* Reset Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-3 px-4 rounded-lg transition-colors"
              >
                {loading ? 'Resetting Password...' : 'Reset Password'}
              </button>
            </div>
          </form>
        )}

        {/* Sign In Link */}
        <div className="text-center mt-6">
          <p className="text-gray-600">
            Remember your password?{' '}
            <Link to="/signin" className="text-blue-600 hover:text-blue-700 font-medium">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default ForgotPassword