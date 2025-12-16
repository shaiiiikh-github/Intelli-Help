'use client'

import { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react'

interface User {
  id: string
  name: string
  email: string
  organizationName: string
  preferredLanguage: string
}

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  login: (email: string, password: string, signupData?: { name: string; organizationName: string }) => Promise<boolean>
  logout: () => void
  updateUser: (updates: Partial<User>) => void
  updateLanguage: (language: string) => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const defaultUser: User = {
  id: '1',
  name: 'John Doe',
  email: 'john@company.com',
  organizationName: 'Acme Corporation',
  preferredLanguage: 'en',
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    // Check for saved user session
    const savedUser = localStorage.getItem('user')
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser))
      } catch (error) {
        console.warn('Failed to parse saved user:', error)
      }
    }
  }, [])

  useEffect(() => {
    if (mounted && user) {
      localStorage.setItem('user', JSON.stringify(user))
    } else if (mounted && !user) {
      localStorage.removeItem('user')
    }
  }, [user, mounted])

  const login = useCallback(async (email: string, password: string, signupData?: { name: string; organizationName: string }): Promise<boolean> => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // For demo purposes, accept any credentials
    // In production, this would validate against your backend
    const loggedInUser: User = {
      ...defaultUser,
      email,
      ...(signupData && {
        name: signupData.name,
        organizationName: signupData.organizationName,
      }),
    }
    
    setUser(loggedInUser)
    return true
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    // Redirect to home page
    if (typeof window !== 'undefined') {
      window.location.href = '/'
    }
  }, [])

  const updateUser = useCallback((updates: Partial<User>) => {
    setUser(prev => prev ? { ...prev, ...updates } : null)
  }, [])

  const updateLanguage = useCallback((language: string) => {
    setUser(prev => prev ? { ...prev, preferredLanguage: language } : null)
  }, [])

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: !!user,
      login,
      logout,
      updateUser,
      updateLanguage,
    }),
    [user, login, logout, updateUser, updateLanguage]
  )

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

