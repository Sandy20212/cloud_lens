'use client'

import { createContext, useContext, useState, useCallback, ReactNode } from 'react'

interface User {
  id: string
  email: string
  name: string
}

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<void>
  register: (email: string, password: string, name: string) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('cloudlens_user')
      return stored ? JSON.parse(stored) : null
    }
    return null
  })

  const login = useCallback(async (email: string, password: string) => {
    // Mock authentication
    if (email && password.length >= 6) {
      const newUser: User = {
        id: `user_${Date.now()}`,
        email,
        name: email.split('@')[0],
      }
      setUser(newUser)
      localStorage.setItem('cloudlens_user', JSON.stringify(newUser))
    } else {
      throw new Error('Invalid credentials')
    }
  }, [])

  const register = useCallback(async (email: string, password: string, name: string) => {
    // Mock registration
    if (email && password.length >= 6 && name) {
      const newUser: User = {
        id: `user_${Date.now()}`,
        email,
        name,
      }
      setUser(newUser)
      localStorage.setItem('cloudlens_user', JSON.stringify(newUser))
    } else {
      throw new Error('Invalid registration data')
    }
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    localStorage.removeItem('cloudlens_user')
  }, [])

  const value: AuthContextType = {
    user,
    isAuthenticated: !!user,
    login,
    register,
    logout,
  }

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
