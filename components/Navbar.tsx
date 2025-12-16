'use client'

import Link from 'next/link'
import { FileText, Menu, X } from 'lucide-react'
import { useState } from 'react'
import ThemeToggle from './ThemeToggle'
import ProfileDropdown from './ProfileDropdown'
import LanguageSwitcher from './LanguageSwitcher'
import { useAuth } from '@/contexts/AuthContext'
import { useTranslation } from '@/contexts/TranslationContext'

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { isAuthenticated } = useAuth()
  const { t } = useTranslation()

  return (
    <nav className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 sticky top-0 z-50 transition-all duration-300 shadow-sm dark:shadow-gray-900/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2 transition-transform duration-300 hover:scale-105">
              <div className="relative">
                <FileText className="h-6 w-6 text-primary-600 dark:text-primary-400 transition-transform duration-300 hover:rotate-12" />
                <div className="absolute inset-0 bg-primary-600/20 dark:bg-primary-400/20 rounded-full blur-xl -z-10"></div>
              </div>
              <span className="text-xl font-semibold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-gray-100 dark:to-gray-300 bg-clip-text text-transparent">
                IntelliHelp
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <Link href="/features" className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white font-medium transition-colors duration-200">
              {t.nav.features}
            </Link>
            <Link href="/pricing" className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white font-medium transition-colors duration-200">
              {t.nav.pricing}
            </Link>
            {isAuthenticated && (
              <Link href="/dashboard" className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white font-medium transition-colors duration-200">
                {t.nav.dashboard}
              </Link>
            )}
            {!isAuthenticated ? (
              <>
                <Link href="/login" className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white font-medium transition-colors duration-200">
                  {t.nav.signIn}
                </Link>
                <LanguageSwitcher />
                <ThemeToggle />
                <Link href="/signup" className="btn-primary">
                  {t.nav.getStarted}
                </Link>
              </>
            ) : (
              <>
                <LanguageSwitcher />
                <ThemeToggle />
                <ProfileDropdown />
              </>
            )}
          </div>

          {/* Mobile menu button and theme toggle */}
          <div className="md:hidden flex items-center space-x-3">
            <ThemeToggle />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-4 animate-fade-in bg-white/95 dark:bg-gray-900/95 backdrop-blur-md rounded-lg mt-2 border border-gray-200 dark:border-gray-800">
            <Link href="/features" className="block text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white font-medium px-4 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
              {t.nav.features}
            </Link>
            <Link href="/pricing" className="block text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white font-medium px-4 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
              {t.nav.pricing}
            </Link>
            {isAuthenticated && (
              <Link href="/dashboard" className="block text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white font-medium px-4 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                {t.nav.dashboard}
              </Link>
            )}
            <div className="px-4 flex items-center space-x-2">
              <LanguageSwitcher />
              <ThemeToggle />
            </div>
            {!isAuthenticated ? (
              <>
                <Link href="/login" className="block text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white font-medium px-4 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                  {t.nav.signIn}
                </Link>
                <Link href="/signup" className="block btn-primary text-center mx-4">
                  {t.nav.getStarted}
                </Link>
              </>
            ) : (
              <div className="px-4">
                <ProfileDropdown />
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  )
}

