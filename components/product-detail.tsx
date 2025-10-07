"use client"

import { useState } from "react"
import { Minus, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"

interface ProductDetailProps {
  productId: string
}

export function ProductDetail({ productId }: ProductDetailProps) {
  const [selectedSize, setSelectedSize] = useState("38")
  const [quantity, setQuantity] = useState(1)
  const [selectedColor, setSelectedColor] = useState("black")
  const router = useRouter()

  // Mock product data - in real app this would come from API
  const product = {
    id: productId,
    name: "Adidas Prophere",
    price: 85,
    description:
      "Lorem ipsum dolor sit amet consectetur adipiscing elit. Mauris tempor erat laoreet turpis lobortis, eu tincidunt libero blandit. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Proin sodales ultrices nulla blandit volutpat.",
    image: "/black-adidas-prophere-sneaker.jpg",
    sizes: ["38", "39", "40", "41", "42"],
    colors: [
      { name: "black", value: "#000000" },
      { name: "white", value: "#ffffff" },
      { name: "blue", value: "#3b82f6" },
    ],
    isFavorite: false,
  }

  const handleQuantityChange = (change: number) => {
    setQuantity(Math.max(1, quantity + change))
  }

  const handleAddToCart = () => {
    // In a real app, this would add to cart state/API
    console.log("Adding to cart:", {
      productId: product.id,
      name: product.name,
      price: product.price,
      quantity,
      selectedSize,
      selectedColor,
    })

    // Show success message and redirect to cart
    alert("Product added to cart!")
    router.push("/cart")
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
      {/* Product Image */}
      <div className="bg-white rounded-lg p-8 shadow-sm">
        <img src={product.image || "/placeholder.svg"} alt={product.name} className="w-full h-96 object-contain" />
      </div>

      {/* Product Info */}
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
          <p className="text-gray-600 leading-relaxed">{product.description}</p>
        </div>

        {/* Available Sizes */}
        <div>
          <h3 className="font-semibold mb-3">Available size</h3>
          <div className="flex gap-2">
            {product.sizes.map((size) => (
              <Button
                key={size}
                variant={selectedSize === size ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedSize(size)}
                className={`w-12 h-12 ${
                  selectedSize === size ? "bg-black text-white" : "border-gray-300 hover:border-black"
                }`}
              >
                {size}
              </Button>
            ))}
          </div>
        </div>

        {/* Colors */}
        <div>
          <h3 className="font-semibold mb-3">Colors</h3>
          <div className="flex gap-2">
            {product.colors.map((color) => (
              <button
                key={color.name}
                onClick={() => setSelectedColor(color.name)}
                className={`w-8 h-8 rounded border-2 ${
                  selectedColor === color.name ? "border-black" : "border-gray-300"
                }`}
                style={{ backgroundColor: color.value }}
              />
            ))}
          </div>
        </div>

        {/* Price and Quantity */}
        <div className="flex items-center gap-4">
          <span className="text-3xl font-bold">{product.price}$</span>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => handleQuantityChange(-1)} className="w-8 h-8 p-0">
              <Minus className="w-4 h-4" />
            </Button>
            <span className="w-8 text-center font-semibold">{quantity}</span>
            <Button variant="outline" size="sm" onClick={() => handleQuantityChange(1)} className="w-8 h-8 p-0">
              <Plus className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Add to Cart Button */}
        <Button onClick={handleAddToCart} className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 text-lg">
          Add to Cart
        </Button>
      </div>
    </div>
  )
}
