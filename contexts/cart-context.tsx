"use client"

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { useAuth } from '@/contexts/auth-context'

interface CartItem {
  id: number
  name: string
  price: number
  image: string
  quantity: number
  brand: string
  category: string
}

interface CartContextType {
  items: CartItem[]
  addToCart: (product: Omit<CartItem, 'quantity'>) => void
  removeFromCart: (id: number) => void
  updateQuantity: (id: number, quantity: number) => void
  clearCart: () => void
  getTotalItems: () => number
  getTotalPrice: () => number
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: ReactNode }) {
  const { isAuthenticated, isHydrated } = useAuth()
  
  // Initialize cart as empty to prevent hydration mismatch
  const [items, setItems] = useState<CartItem[]>([])
  const [isCartHydrated, setIsCartHydrated] = useState(false)

  // Load cart from localStorage after hydration
  useEffect(() => {
    if (isHydrated) {
      const savedCart = localStorage.getItem('sneaker-cart')
      if (savedCart) {
        try {
          const parsedCart = JSON.parse(savedCart)
          setItems(parsedCart)
        } catch (error) {
          console.error('Error parsing saved cart:', error)
        }
      }
      setIsCartHydrated(true)
    }
  }, [isHydrated])

  // Save to localStorage whenever items change (only after hydration)
  useEffect(() => {
    if (isCartHydrated) {
      localStorage.setItem('sneaker-cart', JSON.stringify(items))
    }
  }, [items, isCartHydrated])

  const addToCart = (product: Omit<CartItem, 'quantity'>) => {
    console.log('🛒 CartContext addToCart called with:', product)
    console.log('🔐 isAuthenticated:', isAuthenticated)
    
    // Double check authentication at cart level
    if (!isAuthenticated) {
      console.log('❌ CartContext: User not authenticated, blocking add to cart')
      
      // Show error notification
      const notification = document.createElement('div')
      notification.className = 'fixed top-4 right-4 bg-red-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-slide-in-right'
      notification.innerHTML = `
        <div class="flex items-center gap-2">
          <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"></path>
          </svg>
          <span>🔒 Vui lòng đăng nhập để thêm vào giỏ hàng!</span>
        </div>
      `
      document.body.appendChild(notification)
      
      setTimeout(() => {
        notification.remove()
      }, 3000)
      
      return // Exit early if not authenticated
    }
    
    setItems(prevItems => {
      console.log('Previous items:', prevItems)
      const existingItem = prevItems.find(item => item.id === product.id)
      
      if (existingItem) {
        console.log('Existing item found, updating quantity')
        const newItems = prevItems.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
        console.log('New items after update:', newItems)
        return newItems
      } else {
        console.log('New item, adding to cart')
        const newItems = [...prevItems, { ...product, quantity: 1 }]
        console.log('New items after add:', newItems)
        return newItems
      }
    })
  }

  const removeFromCart = (id: number) => {
    setItems(prevItems => prevItems.filter(item => item.id !== id))
  }

  const updateQuantity = (id: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id)
      return
    }
    
    setItems(prevItems =>
      prevItems.map(item =>
        item.id === id ? { ...item, quantity } : item
      )
    )
  }

  const clearCart = () => {
    setItems([])
    if (typeof window !== 'undefined') {
      localStorage.removeItem('sneaker-cart')
    }
  }

  const getTotalItems = () => {
    return items.reduce((total, item) => total + item.quantity, 0)
  }

  const getTotalPrice = () => {
    return items.reduce((total, item) => total + (item.price * item.quantity), 0)
  }

  return (
    <CartContext.Provider value={{
      items,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      getTotalItems,
      getTotalPrice
    }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}