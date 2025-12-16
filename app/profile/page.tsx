'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { useRouter } from 'next/navigation'
import { useTranslation } from '@/contexts/TranslationContext'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { User, Building2, Globe, Save, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

const supportedLanguages = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'es', name: 'Spanish', flag: '🇪🇸' },
  { code: 'fr', name: 'French', flag: '🇫🇷' },
  { code: 'de', name: 'German', flag: '🇩🇪' },
  { code: 'it', name: 'Italian', flag: '🇮🇹' },
  { code: 'pt', name: 'Portuguese', flag: '🇵🇹' },
  { code: 'zh', name: 'Chinese', flag: '🇨🇳' },
  { code: 'ja', name: 'Japanese', flag: '🇯🇵' },
  { code: 'ko', name: 'Korean', flag: '🇰🇷' },
  { code: 'ar', name: 'Arabic', flag: '🇸🇦' },
  { code: 'hi', name: 'Hindi', flag: '🇮🇳' },
  { code: 'ru', name: 'Russian', flag: '🇷🇺' },
]

export default function ProfilePage() {
  const { user, updateUser, updateLanguage, isAuthenticated } = useAuth()
  const { language, setLanguage, t } = useTranslation()
  const router = useRouter()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organizationName: '',
    preferredLanguage: 'en',
  })
  const [isSaving, setIsSaving] = useState(false)
  const [saveSuccess, setSaveSuccess] = useState(false)

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login')
      return
    }

    if (user) {
      setFormData({
        name: user.name,
        email: user.email,
        organizationName: user.organizationName,
        preferredLanguage: user.preferredLanguage,
      })
    }
  }, [user, isAuthenticated, router])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSaving(true)
    setSaveSuccess(false)

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))

    updateUser({
      name: formData.name,
      email: formData.email,
      organizationName: formData.organizationName,
    })
    updateLanguage(formData.preferredLanguage)
    setLanguage(formData.preferredLanguage as any)

    setIsSaving(false)
    setSaveSuccess(true)

    setTimeout(() => setSaveSuccess(false), 3000)
  }

  if (!isAuthenticated || !user) {
    return null
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-gray-50 via-blue-50/20 to-purple-50/20 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800 transition-colors duration-300">
      <Navbar />
      
      <main className="flex-grow max-w-4xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8 animate-fade-in-up">
          <Link
            href="/dashboard"
            className="inline-flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 mb-4 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="text-sm font-medium">Back to Dashboard</span>
          </Link>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 via-primary-600 to-gray-900 dark:from-gray-100 dark:via-primary-400 dark:to-gray-100 bg-clip-text text-transparent mb-2">
            Profile Settings
          </h1>
          <p className="text-gray-600 dark:text-gray-400 font-medium">
            Manage your account information and preferences
          </p>
        </div>

        {/* Profile Card */}
        <div className="card p-6 lg:p-8 shadow-2xl dark:shadow-gray-900/50 animate-scale-in backdrop-blur-sm bg-white/95 dark:bg-gray-800/95 border-2 border-gray-200/60 dark:border-gray-700/60">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Personal Information */}
            <div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4 flex items-center space-x-2">
                <User className="h-5 w-5 text-primary-600 dark:text-primary-400" />
                <span>{t.profile.personalInfo}</span>
              </h2>
              <div className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    {t.auth.fullName}
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="input-field"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    {t.auth.email}
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="input-field"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Organization Information */}
            <div className="pt-6 border-t border-gray-200 dark:border-gray-700">
              <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4 flex items-center space-x-2">
                <Building2 className="h-5 w-5 text-primary-600 dark:text-primary-400" />
                <span>{t.profile.organization}</span>
              </h2>
              <div>
                <label htmlFor="organizationName" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  {t.auth.organizationName}
                </label>
                <input
                  type="text"
                  id="organizationName"
                  value={formData.organizationName}
                  onChange={(e) => setFormData({ ...formData, organizationName: e.target.value })}
                  className="input-field"
                  required
                />
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                  {t.profile.organizationDesc}
                </p>
              </div>
            </div>

            {/* Language Preferences */}
            <div className="pt-6 border-t border-gray-200 dark:border-gray-700">
              <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4 flex items-center space-x-2">
                <Globe className="h-5 w-5 text-primary-600 dark:text-primary-400" />
                <span>{t.profile.languageSupport}</span>
              </h2>
              <div>
                <label htmlFor="preferredLanguage" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  {t.profile.preferredLanguage}
                </label>
                <select
                  id="preferredLanguage"
                  value={formData.preferredLanguage}
                  onChange={(e) => {
                    setFormData({ ...formData, preferredLanguage: e.target.value })
                    setLanguage(e.target.value as any)
                  }}
                  className="input-field"
                >
                  {supportedLanguages.map((lang) => (
                    <option key={lang.code} value={lang.code}>
                      {lang.flag} {lang.name}
                    </option>
                  ))}
                </select>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                  {t.profile.languageDesc}
                </p>
              </div>

              {/* Supported Languages Display */}
              <div className="mt-4">
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                  {t.profile.supportedLanguages}
                </p>
                <div className="flex flex-wrap gap-2">
                  {supportedLanguages.map((lang) => (
                    <div
                      key={lang.code}
                      className={`px-3 py-1.5 rounded-lg text-sm font-medium border transition-all ${
                        formData.preferredLanguage === lang.code
                          ? 'bg-primary-100 dark:bg-primary-900/30 border-primary-500 dark:border-primary-500 text-primary-700 dark:text-primary-300'
                          : 'bg-gray-100 dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300'
                      }`}
                    >
                      {lang.flag} {lang.name}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Save Button */}
            <div className="pt-6 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between">
              <div>
                {saveSuccess && (
                  <p className="text-sm text-green-600 dark:text-green-400 font-medium animate-fade-in">
                    {t.profile.savedSuccessfully}
                  </p>
                )}
              </div>
              <button
                type="submit"
                disabled={isSaving}
                className="btn-primary flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Save className="h-5 w-5" />
                <span>{isSaving ? t.profile.saving : t.profile.saveChanges}</span>
              </button>
            </div>
          </form>
        </div>
      </main>

      <Footer />
    </div>
  )
}

