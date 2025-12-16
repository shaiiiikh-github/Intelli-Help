'use client'

import Link from 'next/link'
import { FileText } from 'lucide-react'
import { useState, FormEvent } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { useRouter } from 'next/navigation'
import { useTranslation } from '@/contexts/TranslationContext'

type PasswordStrength = 'weak' | 'medium' | 'strong'

export default function Signup() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    organizationName: '',
    password: '',
    confirmPassword: '',
  })
  const [errors, setErrors] = useState<{
    fullName?: string
    email?: string
    organizationName?: string
    password?: string
    confirmPassword?: string
  }>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [passwordStrength, setPasswordStrength] = useState<PasswordStrength | null>(null)
  const { login } = useAuth()
  const router = useRouter()
  const { t } = useTranslation()

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  const calculatePasswordStrength = (password: string): PasswordStrength | null => {
    if (!password) return null
    
    let strength = 0
    if (password.length >= 8) strength++
    if (password.length >= 12) strength++
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++
    if (/\d/.test(password)) strength++
    if (/[^a-zA-Z\d]/.test(password)) strength++

    if (strength <= 2) return 'weak'
    if (strength <= 3) return 'medium'
    return 'strong'
  }

  const getPasswordStrengthColor = (strength: PasswordStrength | null): string => {
    if (!strength) return ''
    switch (strength) {
      case 'weak':
        return 'text-red-600'
      case 'medium':
        return 'text-yellow-600'
      case 'strong':
        return 'text-green-600'
    }
  }

  const getPasswordStrengthText = (strength: PasswordStrength | null): string => {
    if (!strength) return ''
    switch (strength) {
      case 'weak':
        return 'Weak'
      case 'medium':
        return 'Medium'
      case 'strong':
        return 'Strong'
    }
  }

  const handleChange = (field: keyof typeof formData, value: string) => {
    setFormData({ ...formData, [field]: value })
    
    // Clear error for this field
    if (errors[field as keyof typeof errors]) {
      setErrors({ ...errors, [field]: undefined })
    }

    // Update password strength
    if (field === 'password') {
      setPasswordStrength(calculatePasswordStrength(value))
    }
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    const newErrors: typeof errors = {}

    // Validate Full Name
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required'
    } else if (formData.fullName.trim().length < 2) {
      newErrors.fullName = 'Full name must be at least 2 characters'
    }

    // Validate Email
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address'
    }

    // Validate Organization Name
    if (!formData.organizationName.trim()) {
      newErrors.organizationName = 'Organization name is required'
    } else if (formData.organizationName.trim().length < 2) {
      newErrors.organizationName = 'Organization name must be at least 2 characters'
    }

    // Validate Password
    if (!formData.password.trim()) {
      newErrors.password = 'Password is required'
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters'
    }

    // Validate Confirm Password
    if (!formData.confirmPassword.trim()) {
      newErrors.confirmPassword = 'Please confirm your password'
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match'
    }

    setErrors(newErrors)

    if (Object.keys(newErrors).length === 0) {
      // Simulate API call for signup
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Auto-login after successful signup with user data
      const success = await login(formData.email, formData.password, {
        name: formData.fullName,
        organizationName: formData.organizationName,
      })
      if (success) {
        router.push('/dashboard')
      }
    }

    setIsSubmitting(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 via-blue-50/30 to-purple-50/30 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800 px-4 py-12 animate-fade-in relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-400/20 dark:bg-primary-500/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-400/20 dark:bg-purple-500/10 rounded-full blur-3xl animate-float-delayed"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-400/10 dark:bg-blue-500/5 rounded-full blur-3xl animate-glow"></div>
      </div>
      
      <div className="w-full max-w-md relative z-10">
        {/* Logo and Tagline */}
        <div className="text-center mb-8 animate-fade-in-up">
          <Link href="/" className="inline-flex items-center space-x-2 mb-6 transition-transform duration-300 hover:scale-105 group">
            <div className="relative">
              <FileText className="h-10 w-10 text-primary-600 dark:text-primary-400 transition-transform duration-300 group-hover:rotate-12" />
              <div className="absolute inset-0 bg-primary-600/30 dark:bg-primary-400/30 rounded-full blur-xl -z-10 group-hover:blur-2xl transition-all"></div>
            </div>
            <span className="text-3xl font-bold bg-gradient-to-r from-gray-900 via-primary-600 to-gray-900 dark:from-gray-100 dark:via-primary-400 dark:to-gray-100 bg-clip-text text-transparent">
              IntelliHelp
            </span>
          </Link>
          <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">
            {t.auth.accessKnowledge}
          </p>
        </div>

        {/* Signup Card */}
        <div className="card p-8 shadow-2xl dark:shadow-gray-900/50 animate-scale-in backdrop-blur-md bg-white/95 dark:bg-gray-800/95 border-2 border-gray-200/60 dark:border-gray-700/60 hover:border-primary-300/50 dark:hover:border-primary-600/50 transition-all duration-500">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-gray-100 dark:to-gray-300 bg-clip-text text-transparent mb-2 text-center">
            Create Account
          </h1>
          <div className="w-16 h-1 bg-gradient-to-r from-primary-600 to-primary-400 mx-auto mb-2 rounded-full"></div>
          <p className="text-sm text-gray-600 dark:text-gray-400 text-center mb-6 font-medium">
            Each account belongs to an organization
          </p>

          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            {/* Full Name Field */}
            <div>
              <label 
                htmlFor="fullName" 
                className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2"
              >
                {t.auth.fullName}
              </label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                value={formData.fullName}
                onChange={(e) => handleChange('fullName', e.target.value)}
                className={`input-field ${errors.fullName ? 'border-red-500 focus:ring-red-500' : ''}`}
                placeholder="John Doe"
                aria-invalid={errors.fullName ? 'true' : 'false'}
                aria-describedby={errors.fullName ? 'fullName-error' : undefined}
              />
              {errors.fullName && (
                <p 
                  id="fullName-error" 
                  className="mt-1 text-sm text-red-600 animate-slide-in" 
                  role="alert"
                >
                  {errors.fullName}
                </p>
              )}
            </div>

            {/* Email Field */}
            <div>
              <label 
                htmlFor="email" 
                className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2"
              >
                {t.auth.email}
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={(e) => handleChange('email', e.target.value)}
                className={`input-field ${errors.email ? 'border-red-500 focus:ring-red-500' : ''}`}
                placeholder="you@company.com"
                aria-invalid={errors.email ? 'true' : 'false'}
                aria-describedby={errors.email ? 'email-error' : undefined}
              />
              {errors.email && (
                <p 
                  id="email-error" 
                  className="mt-1 text-sm text-red-600 animate-slide-in" 
                  role="alert"
                >
                  {errors.email}
                </p>
              )}
            </div>

            {/* Organization Name Field */}
            <div>
              <label 
                htmlFor="organizationName" 
                className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2"
              >
                {t.auth.organizationName}
              </label>
              <input
                type="text"
                id="organizationName"
                name="organizationName"
                value={formData.organizationName}
                onChange={(e) => handleChange('organizationName', e.target.value)}
                className={`input-field ${errors.organizationName ? 'border-red-500 focus:ring-red-500' : ''}`}
                placeholder="Your Organization"
                aria-invalid={errors.organizationName ? 'true' : 'false'}
                aria-describedby={errors.organizationName ? 'organizationName-error' : undefined}
              />
              {errors.organizationName && (
                <p 
                  id="organizationName-error" 
                  className="mt-1 text-sm text-red-600 animate-slide-in" 
                  role="alert"
                >
                  {errors.organizationName}
                </p>
              )}
            </div>

            {/* Password Field */}
            <div>
              <label 
                htmlFor="password" 
                className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2"
              >
                {t.auth.password}
              </label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={(e) => handleChange('password', e.target.value)}
                className={`input-field ${errors.password ? 'border-red-500 focus:ring-red-500' : ''}`}
                placeholder="••••••••"
                aria-invalid={errors.password ? 'true' : 'false'}
                aria-describedby={errors.password ? 'password-error' : undefined}
              />
              {formData.password && passwordStrength && (
                <p className={`mt-1 text-xs font-semibold ${getPasswordStrengthColor(passwordStrength)} animate-fade-in`}>
                  {t.auth.passwordStrength} <span className="font-bold">
                    {passwordStrength === 'weak' ? t.auth.weak : 
                     passwordStrength === 'medium' ? t.auth.medium : 
                     t.auth.strong}
                  </span>
                </p>
              )}
              {errors.password && (
                <p 
                  id="password-error" 
                  className="mt-1 text-sm text-red-600 animate-slide-in" 
                  role="alert"
                >
                  {errors.password}
                </p>
              )}
              {!errors.password && !passwordStrength && formData.password && (
                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                  {t.auth.passwordHint}
                </p>
              )}
            </div>

            {/* Confirm Password Field */}
            <div>
              <label 
                htmlFor="confirmPassword" 
                className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2"
              >
                {t.auth.confirmPassword}
              </label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={(e) => handleChange('confirmPassword', e.target.value)}
                className={`input-field ${errors.confirmPassword ? 'border-red-500 focus:ring-red-500' : ''}`}
                placeholder="••••••••"
                aria-invalid={errors.confirmPassword ? 'true' : 'false'}
                aria-describedby={errors.confirmPassword ? 'confirmPassword-error' : undefined}
              />
              {errors.confirmPassword && (
                <p 
                  id="confirmPassword-error" 
                  className="mt-1 text-sm text-red-600 animate-slide-in" 
                  role="alert"
                >
                  {errors.confirmPassword}
                </p>
              )}
            </div>

            {/* Submit Button */}
            <button 
              type="submit" 
              disabled={isSubmitting}
              className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? t.common.loading : t.auth.createAccount}
            </button>
          </form>

          {/* Login Link */}
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {t.auth.alreadyHaveAccount}{' '}
              <Link 
                href="/login" 
                className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-semibold focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800 rounded transition-colors"
              >
                {t.nav.signIn}
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

