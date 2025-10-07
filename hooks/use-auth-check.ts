"use client"

import { useAuth } from '@/contexts/auth-context'
import { useRouter } from 'next/navigation'

export function useAuthCheck() {
  const { isAuthenticated, isHydrated } = useAuth()
  const router = useRouter()

  const requireAuth = (action: string = "thực hiện thao tác này") => {
    console.log('🔐 requireAuth called:', { isAuthenticated, isHydrated, action })
    
    // Don't check auth until hydrated to prevent hydration mismatch
    if (!isHydrated) {
      console.log('⏳ Not hydrated yet, skipping auth check')
      return false
    }
    
    if (!isAuthenticated) {
      console.log('❌ Auth required but user not authenticated')
      
      // Show login required notification
      const notification = document.createElement('div')
      notification.className = 'fixed top-4 right-4 bg-red-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-slide-in-right'
      notification.innerHTML = `
        <div class="flex items-center gap-2">
          <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"></path>
          </svg>
          <span>Vui lòng đăng nhập để ${action}!</span>
        </div>
      `
      document.body.appendChild(notification)
      
      setTimeout(() => {
        notification.remove()
        router.push('/login')
      }, 2000)
      
      return false
    }
    
    console.log('✅ Auth check passed')
    return true
  }

  return { requireAuth, isAuthenticated, isHydrated }
}