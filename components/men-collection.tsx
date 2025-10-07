"use client"

import { useState } from "react"
import { Heart, Star, Filter, Grid, List } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { useCart } from "@/contexts/cart-context"
import { QuickViewModal } from "@/components/quick-view-modal"
import { useAuthCheck } from "@/hooks/use-auth-check"

const menProducts = [
  {
    id: 1,
    name: "Nike Air Max 270 React",
    price: 150,
    originalPrice: 180,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
    category: "Casual",
    rating: 4.8,
    reviews: 124,
    isNew: true,
    isSale: true,
    colors: ["#000000", "#ffffff", "#1f2937"],
    brand: "Nike",
    description: "Revolutionary comfort meets iconic style"
  },
  {
    id: 2,
    name: "Nike Air Max 270 React",
    price: 150,
    originalPrice: 180,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
    category: "Casual",
    rating: 4.8,
    reviews: 124,
    isNew: true,
    isSale: true,
    colors: ["#000000", "#ffffff", "#1f2937"],
    brand: "Nike",
    description: "Revolutionary comfort meets iconic style"
  },
  {
    id: 3,
    name: "Nike Air Max 270 React",
    price: 150,
    originalPrice: 180,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
    category: "Casual",
    rating: 4.8,
    reviews: 124,
    isNew: true,
    isSale: true,
    colors: ["#000000", "#ffffff", "#1f2937"],
    brand: "Nike",
    description: "Revolutionary comfort meets iconic style"
  },
  {
    id: 4,
    name: "Nike Air Max 270 React",
    price: 150,
    originalPrice: 180,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
    category: "Casual",
    rating: 4.8,
    reviews: 124,
    isNew: true,
    isSale: true,
    colors: ["#000000", "#ffffff", "#1f2937"],
    brand: "Nike",
    description: "Revolutionary comfort meets iconic style"
  },
  {
    id: 5,
    name: "Nike Air Max 270 React",
    price: 150,
    originalPrice: 180,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
    category: "Casual",
    rating: 4.8,
    reviews: 124,
    isNew: true,
    isSale: true,
    colors: ["#000000", "#ffffff", "#1f2937"],
    brand: "Nike",
    description: "Revolutionary comfort meets iconic style"
  },
  {
    id: 6,
    name: "Nike Air Max 270 React",
    price: 150,
    originalPrice: 180,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
    category: "Casual",
    rating: 4.8,
    reviews: 124,
    isNew: true,
    isSale: true,
    colors: ["#000000", "#ffffff", "#1f2937"],
    brand: "Nike",
    description: "Revolutionary comfort meets iconic style"
  }
]

const categories = ["All", "Casual", "Running", "Basketball", "Skateboard"]

export function MenCollection() {
  const { addToCart } = useCart()
  const { requireAuth } = useAuthCheck()
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [favorites, setFavorites] = useState<number[]>([])
  const [selectedProduct, setSelectedProduct] = useState<typeof menProducts[0] | null>(null)
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false)

  const filteredProducts = selectedCategory === "All" 
    ? menProducts 
    : menProducts.filter(product => product.category === selectedCategory)

  const toggleFavorite = (productId: number) => {
    setFavorites(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    )
  }

  const handleAddToCart = (product: typeof menProducts[0]) => {
    if (!requireAuth("thêm sản phẩm vào giỏ hàng")) {
      return
    }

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

  const handleQuickView = (product: typeof menProducts[0]) => {
    setSelectedProduct(product)
    setIsQuickViewOpen(true)
  }

  const handleBuyNow = (product: typeof menProducts[0]) => {
    if (!requireAuth("mua sản phẩm")) {
      return
    }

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
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 text-white mb-12">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative px-8 py-16 md:px-16 md:py-24">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in-up">
              Men's Collection
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 animate-fade-in-up animation-delay-200">
              Discover premium footwear designed for the modern man
            </p>
            <Button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 text-lg rounded-full transform hover:scale-105 transition-all duration-300 animate-fade-in-up animation-delay-400">
              Shop Now
            </Button>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full transition-all duration-300 ${
                selectedCategory === category
                  ? "bg-blue-600 hover:bg-blue-700 text-white shadow-lg transform scale-105"
                  : "hover:bg-blue-50 hover:border-blue-300 hover:scale-105"
              }`}
            >
              {category}
            </Button>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-white rounded-full p-1 shadow-md">
            <Button
              variant={viewMode === "grid" ? "default" : "ghost"}
              size="sm"
              onClick={() => setViewMode("grid")}
              className="rounded-full"
            >
              <Grid className="w-4 h-4" />
            </Button>
            <Button
              variant={viewMode === "list" ? "default" : "ghost"}
              size="sm"
              onClick={() => setViewMode("list")}
              className="rounded-full"
            >
              <List className="w-4 h-4" />
            </Button>
          </div>
          <Button variant="outline" className="rounded-full hover:scale-105 transition-transform">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
        </div>
      </div>

      {/* Products Grid */}
      <div className={`grid gap-6 ${
        viewMode === "grid" 
          ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" 
          : "grid-cols-1"
      }`}>
        {filteredProducts.map((product, index) => (
          <Card 
            key={product.id} 
            className="group bg-white shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 hover:rotate-1 rounded-2xl overflow-hidden animate-fade-in-up border border-gray-100"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <CardContent className="p-0">
              <div className="relative overflow-hidden">
                <Link href={`/product/${product.id}`}>
                  <div className="relative overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-64 object-cover cursor-pointer transition-all duration-700 group-hover:scale-110 group-hover:brightness-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                </Link>
                
                {/* Badges */}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  {product.isNew && (
                    <Badge className="bg-green-500 text-white animate-pulse">NEW</Badge>
                  )}
                  {product.isSale && (
                    <Badge className="bg-red-500 text-white animate-bounce">SALE</Badge>
                  )}
                </div>

                {/* Favorite Button */}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => toggleFavorite(product.id)}
                  className="absolute top-4 right-4 p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white transition-all duration-300 transform hover:scale-110"
                >
                  <Heart 
                    className={`w-5 h-5 transition-colors duration-300 ${
                      favorites.includes(product.id) 
                        ? "fill-red-500 text-red-500" 
                        : "text-gray-600"
                    }`} 
                  />
                </Button>

                {/* Quick Actions Overlay */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="flex gap-3">
                    <Button 
                      onClick={(e) => {
                        e.preventDefault()
                        e.stopPropagation()
                        handleQuickView(product)
                      }}
                      className="bg-white text-black hover:bg-gray-100 rounded-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
                    >
                      Quick View
                    </Button>
                    <Button 
                      onClick={(e) => {
                        e.preventDefault()
                        e.stopPropagation()
                        handleAddToCart(product)
                      }}
                      className="bg-orange-500 hover:bg-orange-600 text-white rounded-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-100"
                    >
                      Add to Cart
                    </Button>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="outline" className="text-xs">
                    {product.category}
                  </Badge>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm text-gray-600">{product.rating}</span>
                    <span className="text-xs text-gray-400">({product.reviews})</span>
                  </div>
                </div>

                <div className="mb-2">
                  <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded-full">
                    {product.brand}
                  </span>
                </div>

                <Link href={`/product/${product.id}`}>
                  <h3 className="font-bold text-lg mb-2 hover:text-blue-600 transition-colors cursor-pointer line-clamp-2">
                    {product.name}
                  </h3>
                </Link>

                <p className="text-sm text-gray-600 mb-3 line-clamp-2">{product.description}</p>

                {/* Color Options */}
                <div className="flex gap-2 mb-4">
                  {product.colors.map((color, idx) => (
                    <button
                      key={idx}
                      className="w-6 h-6 rounded-full border-2 border-gray-200 hover:border-gray-400 transition-colors transform hover:scale-110"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>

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
                      handleBuyNow(product)
                    }}
                    className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-6 transform hover:scale-105 transition-all duration-300"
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
      <div className="text-center mt-12">
        <Button 
          variant="outline" 
          className="px-8 py-3 rounded-full hover:bg-blue-50 hover:border-blue-300 transform hover:scale-105 transition-all duration-300"
        >
          Load More Products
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