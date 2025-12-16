'use client'

import { Moon, Sun } from 'lucide-react'
import { useTheme } from '@/contexts/ThemeContext'
import { useEffect, useState } from 'react'

export default function ThemeToggle() {
  const { theme, toggleTheme, mounted } = useTheme()
  const [isAnimating, setIsAnimating] = useState(false)

  const handleToggle = () => {
    setIsAnimating(true)
    toggleTheme()
    setTimeout(() => setIsAnimating(false), 300)
  }

  if (!mounted) {
    return (
      <div className="relative p-2 rounded-lg bg-gray-100 dark:bg-gray-800 w-9 h-9 flex items-center justify-center">
        <div className="w-5 h-5" />
      </div>
    )
  }

  return (
    <button
      onClick={handleToggle}
      className="relative p-2 rounded-lg bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900 text-gray-700 dark:text-gray-300 hover:from-gray-200 hover:to-gray-300 dark:hover:from-gray-700 dark:hover:to-gray-800 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900 shadow-md hover:shadow-lg transform hover:scale-105 active:scale-95"
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
      title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
    >
      <div className="relative w-5 h-5">
        <Sun
          className={`absolute inset-0 w-5 h-5 transition-all duration-500 ease-in-out ${
            theme === 'dark'
              ? 'rotate-180 scale-0 opacity-0'
              : 'rotate-0 scale-100 opacity-100'
          } ${isAnimating ? 'animate-pulse' : ''}`}
        />
        <Moon
          className={`absolute inset-0 w-5 h-5 transition-all duration-500 ease-in-out ${
            theme === 'dark'
              ? 'rotate-0 scale-100 opacity-100'
              : '-rotate-180 scale-0 opacity-0'
          } ${isAnimating ? 'animate-pulse' : ''}`}
        />
      </div>
      <span className="sr-only">Toggle theme</span>
    </button>
  )
}

