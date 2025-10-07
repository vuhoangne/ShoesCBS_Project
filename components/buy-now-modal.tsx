"use client"

import React, { useState } from "react"
import { X, CreditCard, Truck, Shield, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useCart } from "@/contexts/cart-context"
import { useOrders } from "@/contexts/order-context"
import { useAuth } from "@/contexts/auth-context"

interface Product {
  id: number
  name: string
  price: number
  originalPrice?: number
  image: string
  brand: string
  category: string
}

interface BuyNowModalProps {
  product: Product | null
  isOpen: boolean
  onClose: () => void
}

export function BuyNowModal({ product, isOpen, onClose }: BuyNowModalProps) {
  const { addOrder } = useOrders()
  const { user } = useAuth()
  const [quantity, setQuantity] = useState(1)
  const [customerInfo, setCustomerInfo] = useState({
    name: "",
    email: "",
    phone: "",
    address: ""
  })
  const [isProcessing, setIsProcessing] = useState(false)

  if (!isOpen || !product) return null

  const totalPrice = product.price * quantity
  const shipping = 10
  const tax = totalPrice * 0.1
  const finalTotal = totalPrice + shipping + tax

  const handlePurchase = async () => {
    if (!customerInfo.name || !customerInfo.email || !customerInfo.phone || !customerInfo.address) {
      alert("Vui lòng điền đầy đủ thông tin!")
      return
    }

    if (!user) {
      alert("Vui lòng đăng nhập để mua hàng!")
      return
    }

    setIsProcessing(true)
    
    // Simulate API call
    setTimeout(() => {
      // Create order item
      const orderItem = {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: quantity,
        brand: product.brand,
        category: product.category
      }

      // Add to order history
      const orderId = addOrder([orderItem], customerInfo)
      
      setIsProcessing(false)
      onClose()
      
      // Reset form
      setQuantity(1)
      setCustomerInfo({ name: "", email: "", phone: "", address: "" })
      
      // Redirect to profile after a short delay
      setTimeout(() => {
        window.location.href = '/profile'
      }, 1500)
    }, 2000)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <Card className="relative w-full max-w-4xl mx-4 max-h-[95vh] overflow-y-auto bg-white rounded-3xl shadow-2xl animate-fade-in-up">
        <CardContent className="p-0">
          {/* Header */}
          <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white p-6 rounded-t-3xl">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold flex items-center gap-2">
                  <CreditCard className="w-6 h-6" />
                  Mua Ngay - Thanh Toán Nhanh
                </h2>
                <p className="text-orange-100 mt-1">Hoàn tất đơn hàng trong 2 phút</p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={onClose}
                className="text-white hover:bg-white/20 rounded-full w-10 h-10"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
            {/* Product Summary */}
            <div>
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Star className="w-5 h-5 text-yellow-500" />
                Thông Tin Sản Phẩm
              </h3>
              
              <Card className="bg-gray-50 border-0">
                <CardContent className="p-4">
                  <div className="flex gap-4">
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="w-20 h-20 object-cover rounded-xl"
                    />
                    <div className="flex-1">
                      <h4 className="font-bold text-lg">{product.name}</h4>
                      <p className="text-sm text-gray-600">{product.brand} • {product.category}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-xl font-bold text-orange-600">${product.price}</span>
                        {product.originalPrice && (
                          <span className="text-sm text-gray-400 line-through">${product.originalPrice}</span>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  {/* Quantity Selector */}
                  <div className="mt-4 pt-4 border-t">
                    <label className="block text-sm font-medium mb-2">Số lượng:</label>
                    <div className="flex items-center gap-3">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="w-8 h-8 p-0"
                      >
                        -
                      </Button>
                      <span className="w-12 text-center font-semibold">{quantity}</span>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setQuantity(quantity + 1)}
                        className="w-8 h-8 p-0"
                      >
                        +
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Order Summary */}
              <Card className="mt-6 border-orange-200">
                <CardContent className="p-4">
                  <h4 className="font-bold mb-4">Tóm Tắt Đơn Hàng</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Giá sản phẩm ({quantity} x ${product.price})</span>
                      <span>${totalPrice.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Phí vận chuyển</span>
                      <span>${shipping.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Thuế (10%)</span>
                      <span>${tax.toFixed(2)}</span>
                    </div>
                    <div className="border-t pt-2 flex justify-between font-bold text-lg">
                      <span>Tổng cộng</span>
                      <span className="text-orange-600">${finalTotal.toFixed(2)}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Benefits */}
              <div className="mt-6 space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <Truck className="w-5 h-5 text-green-500" />
                  <span>Miễn phí vận chuyển cho đơn hàng trên $100</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Shield className="w-5 h-5 text-blue-500" />
                  <span>Bảo hành chính hãng 12 tháng</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <CreditCard className="w-5 h-5 text-purple-500" />
                  <span>Thanh toán an toàn 100%</span>
                </div>
              </div>
            </div>

            {/* Customer Information */}
            <div>
              <h3 className="text-xl font-bold mb-6">Thông Tin Giao Hàng</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Họ và tên *</label>
                  <Input
                    placeholder="Nhập họ và tên"
                    value={customerInfo.name}
                    onChange={(e) => setCustomerInfo(prev => ({ ...prev, name: e.target.value }))}
                    className="rounded-xl"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Email *</label>
                  <Input
                    type="email"
                    placeholder="Nhập email"
                    value={customerInfo.email}
                    onChange={(e) => setCustomerInfo(prev => ({ ...prev, email: e.target.value }))}
                    className="rounded-xl"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Số điện thoại *</label>
                  <Input
                    placeholder="Nhập số điện thoại"
                    value={customerInfo.phone}
                    onChange={(e) => setCustomerInfo(prev => ({ ...prev, phone: e.target.value }))}
                    className="rounded-xl"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Địa chỉ giao hàng *</label>
                  <textarea
                    placeholder="Nhập địa chỉ chi tiết"
                    value={customerInfo.address}
                    onChange={(e) => setCustomerInfo(prev => ({ ...prev, address: e.target.value }))}
                    className="w-full p-3 border border-gray-300 rounded-xl resize-none h-20 focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Payment Method */}
              <div className="mt-6">
                <h4 className="font-bold mb-4">Phương Thức Thanh Toán</h4>
                <div className="space-y-2">
                  <label className="flex items-center gap-3 p-3 border rounded-xl cursor-pointer hover:bg-gray-50">
                    <input type="radio" name="payment" defaultChecked className="text-orange-500" />
                    <CreditCard className="w-5 h-5" />
                    <span>Thanh toán khi nhận hàng (COD)</span>
                  </label>
                  <label className="flex items-center gap-3 p-3 border rounded-xl cursor-pointer hover:bg-gray-50 opacity-50">
                    <input type="radio" name="payment" disabled />
                    <CreditCard className="w-5 h-5" />
                    <span>Thẻ tín dụng (Sắp có)</span>
                  </label>
                </div>
              </div>

              {/* Purchase Button */}
              <Button
                onClick={handlePurchase}
                disabled={isProcessing}
                className="w-full mt-8 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white py-4 text-lg font-bold rounded-xl transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                {isProcessing ? (
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Đang xử lý...
                  </div>
                ) : (
                  `Đặt Hàng Ngay - $${finalTotal.toFixed(2)}`
                )}
              </Button>
              
              <p className="text-xs text-gray-500 text-center mt-3">
                Bằng cách đặt hàng, bạn đồng ý với điều khoản sử dụng của chúng tôi
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}