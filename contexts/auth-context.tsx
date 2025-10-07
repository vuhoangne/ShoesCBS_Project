"use client"

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { clearOldProjectData } from '@/utils/clear-old-data'
import { debugStorage } from '@/utils/debug-storage'
import { secureStorage } from '@/utils/secure-storage'

interface User {
  id: number
  name: string
  email: string
  phone?: string
  gender?: 'male' | 'female'
  avatar?: string
}

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  isHydrated: boolean
  login: (email: string, password: string) => Promise<boolean>
  register: (userData: RegisterData) => Promise<boolean>
  logout: () => void
  updateProfile: (userData: Partial<User>) => void
}

interface RegisterData {
  name: string
  email: string
  password: string
  phone?: string
  gender?: 'male' | 'female'
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isHydrated, setIsHydrated] = useState(false)

  // Load user from localStorage on mount
  useEffect(() => {
    console.log('🔄 AuthProvider useEffect running...')
    
    // Mark as hydrated first to prevent hydration mismatch
    setIsHydrated(true)
    
    // Then load user data
    const userData = secureStorage.getItem('user')
    console.log('📦 SecureStorage user:', userData)
    
    if (userData) {
      console.log('✅ Setting user from SecureStorage:', userData)
      setUser(userData)
      setIsAuthenticated(true)
      console.log('👤 User loaded from SecureStorage:', userData)
    } else {
      console.log('❌ No saved user found in SecureStorage')
    }
    
    // Debug storage on load
    setTimeout(() => {
      debugStorage()
    }, 1000)
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // Initialize with demo account if no users exist
    let users = JSON.parse(localStorage.getItem('sneaker-users') || '[]')
    if (users.length === 0) {
      users = [{
        id: 1,
        name: "Cybersoft",
        email: "demo@cybersoft.com",
        password: "123456",
        phone: "+84987654321",
        gender: "male",
        avatar: "https://ui-avatars.com/api/?name=Cybersoft&background=4f46e5"
      }]
      localStorage.setItem('sneaker-users', JSON.stringify(users))
    }
    
    // Check if user exists in localStorage (simulated database)
    const foundUser = users.find((u: any) => u.email === email && u.password === password)
    
    if (foundUser) {
      const { password: _, ...userWithoutPassword } = foundUser
      console.log('✅ Login successful, setting user:', userWithoutPassword)
      setUser(userWithoutPassword)
      setIsAuthenticated(true)
      secureStorage.setItem('user', userWithoutPassword)
      console.log('💾 User saved to SecureStorage')
      
      return true
    }
    
    return false
  }

  const register = async (userData: RegisterData): Promise<boolean> => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    try {
      // Initialize with demo account if no users exist
      let users = JSON.parse(localStorage.getItem('sneaker-users') || '[]')
      if (users.length === 0) {
        users = [{
          id: 1,
          name: "Cybersoft",
          email: "demo@cybersoft.com",
          password: "123456",
          phone: "+84987654321",
          gender: "male",
          avatar: "https://ui-avatars.com/api/?name=Cybersoft&background=4f46e5"
        }]
        localStorage.setItem('sneaker-users', JSON.stringify(users))
      }

      // Check if user already exists
      const existingUser = users.find((u: any) => u.email === userData.email)
      
      if (existingUser) {
        return false // User already exists
      }
      
      // Create new user
      const newUser = {
        id: Date.now(),
        ...userData,
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(userData.name)}&background=4f46e5`
      }
      
      // Save to "database"
      users.push(newUser)
      localStorage.setItem('sneaker-users', JSON.stringify(users))
      
      // Auto login after registration
      const { password: _, ...userWithoutPassword } = newUser
      setUser(userWithoutPassword)
      setIsAuthenticated(true)
      secureStorage.setItem('user', userWithoutPassword)
      
      return true
    } catch (error) {
      console.error('Registration error:', error)
      return false
    }
  }

  const logout = () => {
    setUser(null)
    setIsAuthenticated(false)
    secureStorage.removeItem('user')
    
    // Show logout notification
    const notification = document.createElement('div')
    notification.className = 'fixed top-4 right-4 bg-blue-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-slide-in-right'
    notification.innerHTML = `
      <div class="flex items-center gap-2">
        <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zm10.293 9.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9H7a1 1 0 100 2h7.586l-1.293 1.293z" clip-rule="evenodd"></path>
        </svg>
        <span>Đã đăng xuất thành công!</span>
      </div>
    `
    document.body.appendChild(notification)
    
    setTimeout(() => {
      notification.remove()
    }, 3000)
  }

  const updateProfile = (userData: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...userData }
      setUser(updatedUser)
      secureStorage.setItem('user', updatedUser)
      
      // Update in registered users list
      const users = JSON.parse(localStorage.getItem('sneaker-users') || '[]')
      const updatedUsers = users.map((u: any) => 
        u.id === user.id ? { ...u, ...userData } : u
      )
      localStorage.setItem('sneaker-users', JSON.stringify(updatedUsers))
    }
  }

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated,
      isHydrated,
      login,
      register,
      logout,
      updateProfile
    }}>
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