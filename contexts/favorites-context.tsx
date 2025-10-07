"use client"

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { useAuth } from '@/contexts/auth-context'

interface FavoriteProduct {
  id: number
  name: string
  price: number
  image: string
  brand: string
  category: string
  addedDate: string
}

interface FavoritesContextType {
  favorites: FavoriteProduct[]
  addToFavorites: (product: Omit<FavoriteProduct, 'addedDate'>) => void
  removeFromFavorites: (productId: number) => void
  isFavorite: (productId: number) => boolean
  getFavoritesByUser: (userId: number) => FavoriteProduct[]
  getTotalFavorites: () => number
  clearFavorites: () => void
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined)

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth()
  const [favorites, setFavorites] = useState<(FavoriteProduct & { userId: number })[]>([])

  // Load favorites from localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedFavorites = localStorage.getItem('sneaker-favorites')
      if (savedFavorites) {
        setFavorites(JSON.parse(savedFavorites))
      }
    }
  }, [])

  // Save favorites to localStorage whenever favorites change
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('sneaker-favorites', JSON.stringify(favorites))
    }
  }, [favorites])

  const addToFavorites = (product: Omit<FavoriteProduct, 'addedDate'>) => {
    if (!user) return

    const existingFavorite = favorites.find(fav => fav.id === product.id && fav.userId === user.id)
    if (existingFavorite) return

    const newFavorite = {
      ...product,
      userId: user.id,
      addedDate: new Date().toISOString()
    }

    setFavorites(prev => [...prev, newFavorite])

    // Show success notification
    const notification = document.createElement('div')
    notification.className = 'fixed top-4 right-4 bg-pink-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-slide-in-right'
    notification.innerHTML = `
      <div class="flex items-center gap-2">
        <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clip-rule="evenodd"></path>
        </svg>
        <span>💖 Đã thêm ${product.name} vào yêu thích!</span>
      </div>
    `
    document.body.appendChild(notification)
    
    setTimeout(() => {
      notification.remove()
    }, 3000)
  }

  const removeFromFavorites = (productId: number) => {
    if (!user) return

    const product = favorites.find(fav => fav.id === productId && fav.userId === user.id)
    setFavorites(prev => prev.filter(fav => !(fav.id === productId && fav.userId === user.id)))

    if (product) {
      // Show removal notification
      const notification = document.createElement('div')
      notification.className = 'fixed top-4 right-4 bg-gray-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-slide-in-right'
      notification.innerHTML = `
        <div class="flex items-center gap-2">
          <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd"></path>
          </svg>
          <span>Đã xóa ${product.name} khỏi yêu thích</span>
        </div>
      `
      document.body.appendChild(notification)
      
      setTimeout(() => {
        notification.remove()
      }, 3000)
    }
  }

  const isFavorite = (productId: number): boolean => {
    if (!user) return false
    return favorites.some(fav => fav.id === productId && fav.userId === user.id)
  }

  const getFavoritesByUser = (userId: number): FavoriteProduct[] => {
    return favorites.filter(fav => fav.userId === userId).map(({ userId, ...rest }) => rest)
  }

  const getTotalFavorites = (): number => {
    if (!user) {
      // Try to get user from localStorage if not available in context yet
      if (typeof window !== 'undefined') {
        const savedUser = localStorage.getItem('sneaker-user')
        if (savedUser) {
          const userData = JSON.parse(savedUser)
          return favorites.filter(fav => fav.userId === userData.id).length
        }
      }
      return 0
    }
    return getFavoritesByUser(user.id).length
  }

  const clearFavorites = () => {
    if (!user) return
    setFavorites(prev => prev.filter(fav => fav.userId !== user.id))
  }

  return (
    <FavoritesContext.Provider value={{
      favorites: user ? getFavoritesByUser(user.id) : [],
      addToFavorites,
      removeFromFavorites,
      isFavorite,
      getFavoritesByUser,
      getTotalFavorites,
      clearFavorites
    }}>
      {children}
    </FavoritesContext.Provider>
  )
}

export function useFavorites() {
  const context = useContext(FavoritesContext)
  if (context === undefined) {
    throw new Error('useFavorites must be used within a FavoritesProvider')
  }
  return context
}