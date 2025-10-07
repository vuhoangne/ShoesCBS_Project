"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useAuth } from "@/contexts/auth-context"
import { useOrders } from "@/contexts/order-context"
import { useFavorites } from "@/contexts/favorites-context"

export function DebugPanel() {
  const { user, isAuthenticated } = useAuth()
  const { orders, getTotalOrders, getTotalSpent, getCurrentUserOrders } = useOrders()
  const { getTotalFavorites } = useFavorites()
  const [showDebug, setShowDebug] = useState(false)
  const [storageData, setStorageData] = useState<any>({})

  const refreshStorageData = () => {
    if (typeof window !== 'undefined') {
      const data = {
        user: localStorage.getItem('sneaker-user'),
        orders: localStorage.getItem('sneaker-orders'),
        favorites: localStorage.getItem('sneaker-favorites'),
        cart: localStorage.getItem('sneaker-cart')
      }
      
      setStorageData({
        user: data.user ? JSON.parse(data.user) : null,
        orders: data.orders ? JSON.parse(data.orders) : [],
        favorites: data.favorites ? JSON.parse(data.favorites) : [],
        cart: data.cart ? JSON.parse(data.cart) : []
      })
    }
  }

  useEffect(() => {
    refreshStorageData()
  }, [])

  if (!showDebug) {
    return (
      <Button
        onClick={() => setShowDebug(true)}
        className="fixed bottom-4 right-4 bg-purple-600 hover:bg-purple-700 text-white rounded-full w-12 h-12 z-50"
        title="Debug Panel"
      >
        🐛
      </Button>
    )
  }

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <Card className="w-80 max-h-96 overflow-y-auto">
        <CardContent className="p-4">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold">🐛 Debug Panel</h3>
            <Button
              onClick={() => setShowDebug(false)}
              variant="ghost"
              size="sm"
              className="w-6 h-6 p-0"
            >
              ✕
            </Button>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <strong>Auth Status:</strong>
              <div className="bg-gray-100 p-2 rounded mt-1">
                Authenticated: {isAuthenticated ? '✅' : '❌'}<br/>
                User ID: {user?.id || 'None'}<br/>
                User Name: {user?.name || 'None'}
              </div>
            </div>

            <div>
              <strong>Context Stats:</strong>
              <div className="bg-gray-100 p-2 rounded mt-1">
                Total Orders: {getTotalOrders()}<br/>
                Total Spent: ${getTotalSpent().toFixed(2)}<br/>
                Total Favorites: {getTotalFavorites()}<br/>
                Current User Orders: {getCurrentUserOrders().length}
              </div>
            </div>

            <div>
              <strong>localStorage Data:</strong>
              <div className="bg-gray-100 p-2 rounded mt-1">
                Orders: {storageData.orders?.length || 0}<br/>
                Favorites: {storageData.favorites?.length || 0}<br/>
                Cart: {storageData.cart?.length || 0}
              </div>
            </div>

            <div className="flex gap-1 flex-wrap">
              <Button
                onClick={refreshStorageData}
                size="sm"
                className="text-xs"
              >
                🔄 Refresh
              </Button>
              <Button
                onClick={() => {
                  if (typeof window !== 'undefined') {
                    (window as any).debugStorage?.()
                  }
                }}
                size="sm"
                className="text-xs"
              >
                📝 Console
              </Button>
              <Button
                onClick={() => {
                  if (typeof window !== 'undefined') {
                    (window as any).testAuthPersistence?.()
                  }
                }}
                size="sm"
                className="text-xs"
              >
                🧪 Test Auth
              </Button>
              <Button
                onClick={() => {
                  if (confirm('Reset all data? This will log you out.')) {
                    if (typeof window !== 'undefined') {
                      (window as any).resetSneakerStorage?.()
                    }
                  }
                }}
                size="sm"
                variant="destructive"
                className="text-xs"
              >
                🗑️ Reset
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}