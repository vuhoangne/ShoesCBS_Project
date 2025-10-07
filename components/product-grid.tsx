"use client"

import React, { useState } from "react"
import { Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import { useCart } from "@/contexts/cart-context"
import { useFavorites } from "@/contexts/favorites-context"
import { QuickViewModal } from "@/components/quick-view-modal"
import { useToast } from "@/components/toast"
import { useAuthCheck } from "@/hooks/use-auth-check"

const products = [
  {
    id: 1,
    name: "Adidas Prophere",
    price: 85,
    originalPrice: 100,
    image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400&h=400&fit=crop",
    isFavorite: true,
    isNew: true,
    brand: "Adidas",
    category: "Lifestyle"
  },
  {
    id: 2,
    name: "Adidas Prophere",
    price: 85,
    originalPrice: 100,
    image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400&h=400&fit=crop",
    isFavorite: false,
    isNew: false,
    brand: "Adidas",
    category: "Lifestyle"
  },
  {
    id: 3,
    name: "Adidas Prophere",
    price: 85,
    originalPrice: 100,
    image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400&h=400&fit=crop",
    isFavorite: false,
    isNew: true,
    brand: "Adidas",
    category: "Lifestyle"
  },
  {
    id: 4,
    name: "Adidas Prophere",
    price: 85,
    originalPrice: 100,
    image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400&h=400&fit=crop",
    isFavorite: true,
    isNew: false,
    brand: "Adidas",
    category: "Lifestyle"
  },
  {
    id: 5,
    name: "Adidas Prophere",
    price: 85,
    originalPrice: 100,
    image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400&h=400&fit=crop",
    isFavorite: true,
    isNew: false,
    brand: "Adidas",
    category: "Lifestyle"
  },
  {
    id: 6,
    name: "Adidas Prophere",
    price: 85,
    originalPrice: 100,
    image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400&h=400&fit=crop",
    isFavorite: true,
    isNew: true,
    brand: "Adidas",
    category: "Lifestyle"
  },
]

export function ProductGrid() {
  const { addToCart } = useCart()
  const { showToast } = useToast()
  const { requireAuth } = useAuthCheck()
  const { addToFavorites, removeFromFavorites, isFavorite } = useFavorites()
  const [selectedProduct, setSelectedProduct] = useState<typeof products[0] | null>(null)
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false)

  const handleAddToCart = (product: typeof products[0]) => {
    if (!requireAuth("thêm sản phẩm vào giỏ hàng")) {
      return
    }

    console.log('handleAddToCart called with:', product)
    try {
      addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        brand: product.brand,
        category: product.category
      })
      console.log('addToCart successful')
      
      // Show success notification
      const notification = document.createElement('div')
      notification.className = 'fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-fade-in-up'
      notification.innerHTML = `
        <div class="flex items-center gap-2">
          <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
          </svg>
          <span>${product.name} đã được thêm vào giỏ hàng!</span>
        </div>
      `
      document.body.appendChild(notification)
      
      setTimeout(() => {
        notification.remove()
      }, 3000)
      
    } catch (error) {
      console.error('Error adding to cart:', error)
      alert('Lỗi khi thêm vào giỏ hàng!')
    }
  }

  const handleBuyNow = (product: typeof products[0]) => {
    if (!requireAuth("mua sản phẩm")) {
      return
    }

    console.log('handleBuyNow called with:', product)
    
    // Only proceed if auth check passed
    try {
      // Add to cart first
      addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        brand: product.brand,
        category: product.category
      })
      
      // Show notification
      const notification = document.createElement('div')
      notification.className = 'fixed top-4 right-4 bg-blue-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-fade-in-up'
      notification.innerHTML = `
        <div class="flex items-center gap-2">
          <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
          </svg>
          <span>Đã thêm vào giỏ hàng! Đang chuyển đến thanh toán...</span>
        </div>
      `
      document.body.appendChild(notification)
      
      // Redirect to cart after short delay
      setTimeout(() => {
        notification.remove()
        window.location.href = '/cart'
      }, 1500)
    } catch (error) {
      console.error('Error in handleBuyNow:', error)
    }
  }

  const handleQuickView = (product: typeof products[0]) => {
    console.log('handleQuickView called with:', product)
    alert(`Quick View for ${product.name}`)
    setSelectedProduct(product)
    setIsQuickViewOpen(true)
  }

  const toggleFavorite = (productId: number) => {
    if (!requireAuth("thêm sản phẩm vào yêu thích")) {
      return
    }

    console.log('toggleFavorite called with:', productId)
    const product = products.find(p => p.id === productId)
    
    if (product) {
      if (isFavorite(productId)) {
        removeFromFavorites(productId)
      } else {
        addToFavorites({
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          brand: product.brand,
          category: product.category
        })
      }
    }
  }

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-6 py-4 rounded-2xl shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <span className="text-2xl">⭐</span>
              Featured Products
            </h2>
            <p className="text-purple-100 mt-1">Discover our most popular sneakers</p>
          </div>
          {process.env.NODE_ENV === 'development' && (
            <div className="flex gap-2">
              <Button 
                onClick={() => {
                  console.log('Test Add to Cart!')
                  handleAddToCart(products[0])
                }}
                className="bg-orange-500 text-white hover:bg-orange-600 px-4 py-2 rounded-lg font-medium"
              >
                Test Add Cart
              </Button>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <Card 
            key={product.id} 
            className="group bg-white shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 hover:rotate-1 rounded-2xl overflow-hidden border border-gray-100"
          >
            <CardContent className="p-0">
              <div className="relative overflow-hidden">
                <Link href={`/product/${product.id}`}>
                  <div className="relative">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-56 object-cover cursor-pointer transition-all duration-700 group-hover:scale-110 group-hover:brightness-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                </Link>
                
                {/* Badges */}
                <div className="absolute top-3 left-3 flex flex-col gap-2">
                  {product.isNew && (
                    <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full font-medium animate-pulse">
                      NEW
                    </span>
                  )}
                  {product.originalPrice && (
                    <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full font-medium animate-bounce">
                      SALE
                    </span>
                  )}
                </div>

                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={(e) => {
                    e.preventDefault()
                    e.stopPropagation()
                    console.log('Favorite clicked for:', product.name)
                    toggleFavorite(product.id)
                  }}
                  className="absolute top-3 right-3 p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white transition-all duration-300 transform hover:scale-110 z-10"
                >
                  <Heart className={`w-5 h-5 transition-colors ${isFavorite(product.id) ? "fill-red-500 text-red-500" : "text-gray-600 hover:text-red-500"}`} />
                </Button>

                {/* Quick Actions - Always visible but positioned at bottom */}
                <div className="absolute bottom-4 left-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                  <Button 
                    onClick={(e) => {
                      e.preventDefault()
                      e.stopPropagation()
                      console.log('Quick View clicked for:', product.name)
                      handleQuickView(product)
                    }}
                    className="flex-1 bg-white/90 backdrop-blur-sm text-black hover:bg-white rounded-lg py-2 text-sm font-medium shadow-lg border"
                  >
                    Quick View
                  </Button>
                  <Button 
                    onClick={(e) => {
                      e.preventDefault()
                      e.stopPropagation()
                      console.log('Add to Cart clicked for:', product.name)
                      handleAddToCart(product)
                    }}
                    className="flex-1 bg-orange-500 hover:bg-orange-600 text-white rounded-lg py-2 text-sm font-medium shadow-lg"
                  >
                    Add to Cart
                  </Button>
                </div>
              </div>

              <div className="p-5">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-medium text-purple-600 bg-purple-50 px-2 py-1 rounded-full">
                    {product.brand}
                  </span>
                  <span className="text-xs text-gray-500">{product.category}</span>
                </div>

                <Link href={`/product/${product.id}`}>
                  <h3 className="font-bold text-lg mb-3 hover:text-purple-600 transition-colors cursor-pointer line-clamp-2">
                    {product.name}
                  </h3>
                </Link>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold text-gray-900">${product.price}</span>
                    {product.originalPrice && (
                      <span className="text-lg text-gray-400 line-through">${product.originalPrice}</span>
                    )}
                  </div>
                  <Button 
                    onClick={(e) => {
                      e.preventDefault()
                      e.stopPropagation()
                      console.log('Buy Now clicked for:', product.name)
                      handleBuyNow(product)
                    }}
                    className="bg-gradient-to-r from-orange-400 to-red-400 hover:from-orange-500 hover:to-red-500 text-white rounded-full px-6 transform hover:scale-105 transition-all duration-300"
                  >
                    Buy Now
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick View Modal */}
      <QuickViewModal 
        product={selectedProduct}
        isOpen={isQuickViewOpen}
        onClose={() => setIsQuickViewOpen(false)}
      />


    </div>
  )
}
