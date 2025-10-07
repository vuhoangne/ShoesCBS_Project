"use client"

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { useAuth } from '@/contexts/auth-context'

interface OrderItem {
  id: number
  name: string
  price: number
  image: string
  quantity: number
  brand: string
  category: string
}

interface Order {
  id: string
  userId: number
  items: OrderItem[]
  totalAmount: number
  orderDate: string
  status: 'pending' | 'confirmed' | 'shipping' | 'delivered' | 'cancelled'
  customerInfo: {
    name: string
    email: string
    phone: string
    address: string
  }
}

interface OrderContextType {
  orders: Order[]
  addOrder: (items: OrderItem[], customerInfo: any) => string
  getOrdersByUser: (userId: number) => Order[]
  getCurrentUserOrders: () => Order[]
  getTotalOrders: () => number
  getTotalSpent: () => number
}

const OrderContext = createContext<OrderContextType | undefined>(undefined)

export function OrderProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth()
  const [orders, setOrders] = useState<Order[]>([])

  // Load orders from localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedOrders = localStorage.getItem('sneaker-orders')
      if (savedOrders) {
        const parsedOrders = JSON.parse(savedOrders)
        console.log('📦 Loaded orders from localStorage:', parsedOrders)
        setOrders(parsedOrders)
      } else {
        console.log('📦 No orders found in localStorage')
      }
    }
  }, [])

  // Save orders to localStorage whenever orders change
  useEffect(() => {
    if (typeof window !== 'undefined' && orders.length > 0) {
      console.log('💾 Saving orders to localStorage:', orders)
      localStorage.setItem('sneaker-orders', JSON.stringify(orders))
    }
  }, [orders])

  const addOrder = (items: OrderItem[], customerInfo: any): string => {
    if (!user) return ''

    const orderId = `ORD-${Date.now()}`
    const totalAmount = items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
    
    const newOrder: Order = {
      id: orderId,
      userId: user.id,
      items,
      totalAmount,
      orderDate: new Date().toISOString(),
      status: 'pending',
      customerInfo
    }

    setOrders(prev => [newOrder, ...prev])
    
    // Show success notification
    const notification = document.createElement('div')
    notification.className = 'fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-slide-in-right'
    notification.innerHTML = `
      <div class="flex items-center gap-2">
        <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
        </svg>
        <span>🎉 Đặt hàng thành công! Mã đơn: ${orderId}</span>
      </div>
    `
    document.body.appendChild(notification)
    
    setTimeout(() => {
      notification.remove()
    }, 4000)

    return orderId
  }

  const getOrdersByUser = (userId: number): Order[] => {
    return orders.filter(order => order.userId === userId)
  }

  const getCurrentUserOrders = (): Order[] => {
    if (user) {
      return getOrdersByUser(user.id)
    }
    
    // Try to get user from localStorage if not available in context yet
    if (typeof window !== 'undefined') {
      const savedUser = localStorage.getItem('sneaker-user')
      if (savedUser) {
        const userData = JSON.parse(savedUser)
        return orders.filter(order => order.userId === userData.id)
      }
    }
    
    return []
  }

  const getTotalOrders = (): number => {
    if (!user) {
      // Try to get user from localStorage if not available in context yet
      if (typeof window !== 'undefined') {
        const savedUser = localStorage.getItem('sneaker-user')
        if (savedUser) {
          const userData = JSON.parse(savedUser)
          return orders.filter(order => order.userId === userData.id).length
        }
      }
      return 0
    }
    return getOrdersByUser(user.id).length
  }

  const getTotalSpent = (): number => {
    if (!user) {
      // Try to get user from localStorage if not available in context yet
      if (typeof window !== 'undefined') {
        const savedUser = localStorage.getItem('sneaker-user')
        if (savedUser) {
          const userData = JSON.parse(savedUser)
          return orders.filter(order => order.userId === userData.id).reduce((sum, order) => sum + order.totalAmount, 0)
        }
      }
      return 0
    }
    return getOrdersByUser(user.id).reduce((sum, order) => sum + order.totalAmount, 0)
  }

  return (
    <OrderContext.Provider value={{
      orders,
      addOrder,
      getOrdersByUser,
      getCurrentUserOrders,
      getTotalOrders,
      getTotalSpent
    }}>
      {children}
    </OrderContext.Provider>
  )
}

export function useOrders() {
  const context = useContext(OrderContext)
  if (context === undefined) {
    throw new Error('useOrders must be used within an OrderProvider')
  }
  return context
}