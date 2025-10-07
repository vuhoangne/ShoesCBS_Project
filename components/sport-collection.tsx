"use client"

import { useState } from "react"
import { Heart, Star, Zap, Trophy, Timer } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { useCart } from "@/contexts/cart-context"
import { QuickViewModal } from "@/components/quick-view-modal"

const sportProducts = [
  {
    id: 19,
    name: "Nike Air Zoom Pegasus 40",
    price: 130,
    originalPrice: 150,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
    category: "Running",
    rating: 4.9,
    reviews: 234,
    sportType: "Running",
    isPerformance: true,
    isProfessional: true,
    colors: ["#000000", "#3b82f6", "#ef4444"],
    features: ["Zoom Air", "Breathable", "Lightweight"],
    brand: "Nike",
    description: "Elite running performance with responsive cushioning"
  },
  {
    id: 20,
    name: "Nike Air Zoom Pegasus 40",
    price: 130,
    originalPrice: 150,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
    category: "Running",
    rating: 4.9,
    reviews: 234,
    sportType: "Running",
    isPerformance: true,
    isProfessional: true,
    colors: ["#000000", "#3b82f6", "#ef4444"],
    features: ["Zoom Air", "Breathable", "Lightweight"],
    brand: "Nike",
    description: "Elite running performance with responsive cushioning"
  },
  {
    id: 21,
    name: "Nike Air Zoom Pegasus 40",
    price: 130,
    originalPrice: 150,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
    category: "Running",
    rating: 4.9,
    reviews: 234,
    sportType: "Running",
    isPerformance: true,
    isProfessional: true,
    colors: ["#000000", "#3b82f6", "#ef4444"],
    features: ["Zoom Air", "Breathable", "Lightweight"],
    brand: "Nike",
    description: "Elite running performance with responsive cushioning"
  },
  {
    id: 22,
    name: "Nike Air Zoom Pegasus 40",
    price: 130,
    originalPrice: 150,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
    category: "Running",
    rating: 4.9,
    reviews: 234,
    sportType: "Running",
    isPerformance: true,
    isProfessional: true,
    colors: ["#000000", "#3b82f6", "#ef4444"],
    features: ["Zoom Air", "Breathable", "Lightweight"],
    brand: "Nike",
    description: "Elite running performance with responsive cushioning"
  },
  {
    id: 23,
    name: "Nike Air Zoom Pegasus 40",
    price: 130,
    originalPrice: 150,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
    category: "Running",
    rating: 4.9,
    reviews: 234,
    sportType: "Running",
    isPerformance: true,
    isProfessional: true,
    colors: ["#000000", "#3b82f6", "#ef4444"],
    features: ["Zoom Air", "Breathable", "Lightweight"],
    brand: "Nike",
    description: "Elite running performance with responsive cushioning"
  },
  {
    id: 24,
    name: "Nike Air Zoom Pegasus 40",
    price: 130,
    originalPrice: 150,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
    category: "Running",
    rating: 4.9,
    reviews: 234,
    sportType: "Running",
    isPerformance: true,
    isProfessional: true,
    colors: ["#000000", "#3b82f6", "#ef4444"],
    features: ["Zoom Air", "Breathable", "Lightweight"],
    brand: "Nike",
    description: "Elite running performance with responsive cushioning"
  }
]

const categories = ["All", "Running", "Basketball", "Training", "Football"]
const sportTypes = ["All Sports", "Running", "Basketball", "CrossFit", "Football", "Training"]

export function SportCollection() {
  const { addToCart } = useCart()
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedSportType, setSelectedSportType] = useState("All Sports")
  const [showPerformanceOnly, setShowPerformanceOnly] = useState(false)
  const [favorites, setFavorites] = useState<number[]>([])
  const [selectedProduct, setSelectedProduct] = useState<typeof sportProducts[0] | null>(null)
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false)

  const filteredProducts = sportProducts.filter(product => {
    const categoryMatch = selectedCategory === "All" || product.category === selectedCategory
    const sportMatch = selectedSportType === "All Sports" || product.sportType === selectedSportType
    const performanceMatch = !showPerformanceOnly || product.isPerformance
    return categoryMatch && sportMatch && performanceMatch
  })

  const toggleFavorite = (productId: number) => {
    setFavorites(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    )
  }

  const handleAddToCart = (product: typeof sportProducts[0]) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      brand: product.brand,
      category: product.category
    })
    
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
  }

  const handleQuickView = (product: typeof sportProducts[0]) => {
    setSelectedProduct(product)
    setIsQuickViewOpen(true)
  }

  const handleBuyNow = (product: typeof sportProducts[0]) => {
    // Add to cart first
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      brand: product.brand,
      category: product.category
    })
    
    // Show notification and redirect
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
    
    setTimeout(() => {
      notification.remove()
      window.location.href = '/cart'
    }, 1500)
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-600 via-green-600 to-teal-600 text-white mb-12">
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-20 h-20 border-4 border-white/20 rounded-full animate-pulse"></div>
          <div className="absolute top-20 right-20 w-16 h-16 border-4 border-white/20 rounded-full animate-pulse animation-delay-200"></div>
          <div className="absolute bottom-16 left-20 w-12 h-12 border-4 border-white/20 rounded-full animate-pulse animation-delay-400"></div>
          <div className="absolute bottom-8 right-8 w-24 h-24 border-4 border-white/20 rounded-full animate-pulse animation-delay-600"></div>
        </div>
        <div className="relative px-8 py-16 md:px-16 md:py-24">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-4">
              <Trophy className="w-8 h-8 text-yellow-300 animate-bounce" />
              <span className="text-green-100 font-medium">Sport Collection</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in-up">
              Peak Performance
            </h1>
            <p className="text-xl md:text-2xl text-green-100 mb-8 animate-fade-in-up animation-delay-200">
              Professional-grade athletic footwear for champions
            </p>
            <Button className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-8 py-3 text-lg rounded-full transform hover:scale-105 transition-all duration-300 animate-fade-in-up animation-delay-400 shadow-lg font-bold">
              <Zap className="w-5 h-5 mr-2" />
              Unleash Your Potential
            </Button>
          </div>
        </div>
      </div>



      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProducts.map((product, index) => (
          <Card 
            key={product.id} 
            className="group bg-white shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-4 hover:scale-105 rounded-3xl overflow-hidden animate-fade-in-up border border-green-100"
            style={{ animationDelay: `${index * 120}ms` }}
          >
            <CardContent className="p-0">
              <div className="relative overflow-hidden">
                <Link href={`/product/${product.id}`}>
                  <div className="relative overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-72 object-cover cursor-pointer transition-all duration-700 group-hover:scale-110 group-hover:brightness-110 group-hover:contrast-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-green-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                </Link>
                
                {/* Performance Indicator */}
                {product.isPerformance && (
                  <div className="absolute top-2 left-2 bg-gradient-to-r from-yellow-400 to-orange-400 text-gray-900 px-3 py-1 rounded-full text-xs font-bold animate-pulse">
                    ⚡ PERFORMANCE
                  </div>
                )}

                {/* Badges */}
                <div className="absolute top-4 right-4 flex flex-col gap-2">
                  {product.isProfessional && (
                    <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg">
                      🏆 PRO
                    </Badge>
                  )}
                  {product.originalPrice && (
                    <Badge className="bg-gradient-to-r from-red-500 to-pink-500 text-white animate-bounce shadow-lg">
                      SALE
                    </Badge>
                  )}
                </div>

                {/* Favorite Button */}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => toggleFavorite(product.id)}
                  className="absolute bottom-4 right-4 p-3 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-all duration-300 transform hover:scale-110 shadow-lg"
                >
                  <Heart 
                    className={`w-5 h-5 transition-all duration-300 ${
                      favorites.includes(product.id) 
                        ? "fill-red-500 text-red-500 animate-pulse" 
                        : "text-gray-600 hover:text-red-500"
                    }`} 
                  />
                </Button>

                {/* Quick Actions Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-green-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
                  <div className="flex gap-3 transform scale-75 group-hover:scale-100 transition-transform duration-300">
                    <Button 
                      onClick={(e) => {
                        e.preventDefault()
                        e.stopPropagation()
                        handleQuickView(product)
                      }}
                      className="bg-white/90 text-gray-900 hover:bg-white rounded-full backdrop-blur-sm shadow-lg"
                    >
                      Quick View
                    </Button>
                    <Button 
                      onClick={(e) => {
                        e.preventDefault()
                        e.stopPropagation()
                        handleAddToCart(product)
                      }}
                      className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white rounded-full shadow-lg"
                    >
                      Add to Cart
                    </Button>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">
                    {product.brand}
                  </span>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium text-gray-700">{product.rating}</span>
                    <span className="text-xs text-gray-400">({product.reviews})</span>
                  </div>
                </div>

                <Link href={`/product/${product.id}`}>
                  <h3 className="font-bold text-xl mb-3 hover:text-green-600 transition-colors cursor-pointer line-clamp-2">
                    {product.name}
                  </h3>
                </Link>

                <p className="text-sm text-gray-600 mb-3 line-clamp-2">{product.description}</p>

                {/* Features */}
                <div className="flex flex-wrap gap-1 mb-4">
                  {product.features.slice(0, 2).map((feature, idx) => (
                    <span key={idx} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                      {feature}
                    </span>
                  ))}
                </div>

                {/* Color Options */}
                <div className="flex gap-2 mb-4">
                  {product.colors.map((color, idx) => (
                    <button
                      key={idx}
                      className="w-7 h-7 rounded-full border-2 border-gray-200 hover:border-green-300 transition-all transform hover:scale-110 shadow-sm"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                      ${product.price}
                    </span>
                    {product.originalPrice && (
                      <span className="text-lg text-gray-400 line-through">${product.originalPrice}</span>
                    )}
                  </div>
                  <Button 
                    onClick={(e) => {
                      e.preventDefault()
                      e.stopPropagation()
                      handleBuyNow(product)
                    }}
                    className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white rounded-full px-6 transform hover:scale-105 transition-all duration-300 shadow-lg"
                  >
                    Buy Now
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Load More */}
      <div className="text-center mt-16">
        <Button 
          variant="outline" 
          className="px-8 py-3 rounded-full hover:bg-green-50 hover:border-green-300 transform hover:scale-105 transition-all duration-300 border-green-200"
        >
          <Trophy className="w-4 h-4 mr-2" />
          More Athletic Gear
        </Button>
      </div>

      {/* Modals */}
      <QuickViewModal 
        product={selectedProduct}
        isOpen={isQuickViewOpen}
        onClose={() => setIsQuickViewOpen(false)}
      />


    </div>
  )
}