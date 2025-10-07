"use client"

import { useState } from "react"
import { Heart, Star, Sparkles, ShoppingBag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { useCart } from "@/contexts/cart-context"
import { QuickViewModal } from "@/components/quick-view-modal"

const womenProducts = [
  {
    id: 7,
    name: "Nike Air Force 1 Shadow",
    price: 110,
    originalPrice: 130,
    image: "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?w=400&h=400&fit=crop",
    category: "Lifestyle",
    rating: 4.9,
    reviews: 89,
    isNew: true,
    isTrending: true,
    colors: ["#fbbf24", "#ec4899", "#ffffff"],
    brand: "Nike",
    description: "Elevated style with double the attitude"
  },
  {
    id: 8,
    name: "Nike Air Force 1 Shadow",
    price: 110,
    originalPrice: 130,
    image: "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?w=400&h=400&fit=crop",
    category: "Lifestyle",
    rating: 4.9,
    reviews: 89,
    isNew: true,
    isTrending: true,
    colors: ["#fbbf24", "#ec4899", "#ffffff"],
    brand: "Nike",
    description: "Elevated style with double the attitude"
  },
  {
    id: 9,
    name: "Nike Air Force 1 Shadow",
    price: 110,
    originalPrice: 130,
    image: "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?w=400&h=400&fit=crop",
    category: "Lifestyle",
    rating: 4.9,
    reviews: 89,
    isNew: true,
    isTrending: true,
    colors: ["#fbbf24", "#ec4899", "#ffffff"],
    brand: "Nike",
    description: "Elevated style with double the attitude"
  },
  {
    id: 10,
    name: "Nike Air Force 1 Shadow",
    price: 110,
    originalPrice: 130,
    image: "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?w=400&h=400&fit=crop",
    category: "Lifestyle",
    rating: 4.9,
    reviews: 89,
    isNew: true,
    isTrending: true,
    colors: ["#fbbf24", "#ec4899", "#ffffff"],
    brand: "Nike",
    description: "Elevated style with double the attitude"
  },
  {
    id: 11,
    name: "Nike Air Force 1 Shadow",
    price: 110,
    originalPrice: 130,
    image: "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?w=400&h=400&fit=crop",
    category: "Lifestyle",
    rating: 4.9,
    reviews: 89,
    isNew: true,
    isTrending: true,
    colors: ["#fbbf24", "#ec4899", "#ffffff"],
    brand: "Nike",
    description: "Elevated style with double the attitude"
  },
  {
    id: 12,
    name: "Nike Air Force 1 Shadow",
    price: 110,
    originalPrice: 130,
    image: "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?w=400&h=400&fit=crop",
    category: "Lifestyle",
    rating: 4.9,
    reviews: 89,
    isNew: true,
    isTrending: true,
    colors: ["#fbbf24", "#ec4899", "#ffffff"],
    brand: "Nike",
    description: "Elevated style with double the attitude"
  }
]

const categories = ["All", "Lifestyle", "Classic", "Sport", "Casual", "Skateboard", "Retro", "Luxury"]

export function WomenCollection() {
  const { addToCart } = useCart()
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [favorites, setFavorites] = useState<number[]>([])
  const [selectedProduct, setSelectedProduct] = useState<typeof womenProducts[0] | null>(null)
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false)

  const filteredProducts = selectedCategory === "All" 
    ? womenProducts 
    : womenProducts.filter(product => product.category === selectedCategory)

  const toggleFavorite = (productId: number) => {
    setFavorites(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    )
  }

  const handleAddToCart = (product: typeof womenProducts[0]) => {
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

  const handleQuickView = (product: typeof womenProducts[0]) => {
    setSelectedProduct(product)
    setIsQuickViewOpen(true)
  }

  const handleBuyNow = (product: typeof womenProducts[0]) => {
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
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white mb-12">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-pink-600/30 to-purple-600/30"></div>
          <div className="absolute top-10 left-10 w-32 h-32 bg-white/10 rounded-full animate-float"></div>
          <div className="absolute bottom-10 right-10 w-24 h-24 bg-white/10 rounded-full animate-float-delayed"></div>
        </div>
        <div className="relative px-8 py-16 md:px-16 md:py-24">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-8 h-8 text-yellow-300 animate-pulse" />
              <span className="text-yellow-300 font-medium">Women's Collection</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in-up">
              Step Into Elegance
            </h1>
            <p className="text-xl md:text-2xl text-pink-100 mb-8 animate-fade-in-up animation-delay-200">
              Discover shoes that blend style, comfort, and confidence
            </p>
            <Button className="bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-white px-8 py-3 text-lg rounded-full transform hover:scale-105 transition-all duration-300 animate-fade-in-up animation-delay-400 shadow-lg">
              <ShoppingBag className="w-5 h-5 mr-2" />
              Explore Collection
            </Button>
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {categories.map((category) => (
          <Button
            key={category}
            variant={selectedCategory === category ? "default" : "outline"}
            onClick={() => setSelectedCategory(category)}
            className={`rounded-full transition-all duration-300 ${
              selectedCategory === category
                ? "bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white shadow-lg transform scale-105"
                : "hover:bg-pink-50 hover:border-pink-300 hover:scale-105 border-pink-200"
            }`}
          >
            {category}
          </Button>
        ))}
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProducts.map((product, index) => (
          <Card 
            key={product.id} 
            className="group bg-white shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-4 hover:rotate-1 rounded-3xl overflow-hidden animate-fade-in-up border border-pink-100"
            style={{ animationDelay: `${index * 150}ms` }}
          >
            <CardContent className="p-0">
              <div className="relative overflow-hidden">
                <Link href={`/product/${product.id}`}>
                  <div className="relative overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-72 object-cover cursor-pointer transition-all duration-700 group-hover:scale-110 group-hover:brightness-110 group-hover:saturate-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-pink-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                </Link>
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                {/* Badges */}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  {product.isNew && (
                    <Badge className="bg-gradient-to-r from-green-400 to-emerald-500 text-white animate-pulse shadow-lg">
                      ✨ NEW
                    </Badge>
                  )}
                  {product.isTrending && (
                    <Badge className="bg-gradient-to-r from-pink-400 to-rose-500 text-white animate-bounce shadow-lg">
                      🔥 TRENDING
                    </Badge>
                  )}
                  {product.originalPrice && (
                    <Badge className="bg-gradient-to-r from-red-400 to-pink-500 text-white shadow-lg">
                      SALE
                    </Badge>
                  )}
                </div>

                {/* Favorite Button */}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => toggleFavorite(product.id)}
                  className="absolute top-4 right-4 p-3 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-all duration-300 transform hover:scale-110 shadow-lg"
                >
                  <Heart 
                    className={`w-5 h-5 transition-all duration-300 ${
                      favorites.includes(product.id) 
                        ? "fill-pink-500 text-pink-500 animate-pulse" 
                        : "text-gray-600 hover:text-pink-500"
                    }`} 
                  />
                </Button>

                {/* Quick Actions Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-pink-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end justify-center pb-6">
                  <div className="flex gap-3 transform translate-y-8 group-hover:translate-y-0 transition-transform duration-300">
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
                      className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white rounded-full shadow-lg"
                    >
                      Add to Cart
                    </Button>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <Badge variant="outline" className="text-xs border-pink-200 text-pink-600">
                    {product.category}
                  </Badge>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium text-gray-700">{product.rating}</span>
                    <span className="text-xs text-gray-400">({product.reviews})</span>
                  </div>
                </div>

                <div className="mb-2">
                  <span className="text-xs font-medium text-pink-600 bg-pink-50 px-2 py-1 rounded-full">
                    {product.brand}
                  </span>
                </div>

                <Link href={`/product/${product.id}`}>
                  <h3 className="font-bold text-xl mb-3 hover:text-pink-600 transition-colors cursor-pointer line-clamp-2">
                    {product.name}
                  </h3>
                </Link>

                <p className="text-sm text-gray-600 mb-4 line-clamp-2">{product.description}</p>

                {/* Color Options */}
                <div className="flex gap-2 mb-4">
                  {product.colors.map((color, idx) => (
                    <button
                      key={idx}
                      className="w-7 h-7 rounded-full border-2 border-gray-200 hover:border-pink-300 transition-all transform hover:scale-110 shadow-sm"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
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
                    className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white rounded-full px-6 transform hover:scale-105 transition-all duration-300 shadow-lg"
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
          className="px-8 py-3 rounded-full hover:bg-pink-50 hover:border-pink-300 transform hover:scale-105 transition-all duration-300 border-pink-200"
        >
          Discover More Styles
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