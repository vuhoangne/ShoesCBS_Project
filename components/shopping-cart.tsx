"use client"

import React, { useState, useEffect } from "react"
import { Minus, Plus, Trash2, X } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { useCart } from "@/contexts/cart-context"
import { useOrders } from "@/contexts/order-context"
import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"

interface CartItemWithSelection {
  id: number
  name: string
  image: string
  price: number
  quantity: number
  selected: boolean
  brand: string
  category: string
}

export function ShoppingCart() {
  const { items, updateQuantity, removeFromCart } = useCart()
  const { addOrder } = useOrders()
  const { user } = useAuth()
  const router = useRouter()
  const [cartItems, setCartItems] = useState<CartItemWithSelection[]>([])

  // Sync cart items with selection state
  useEffect(() => {
    setCartItems(items.map(item => ({ ...item, selected: true })))
  }, [items])

  const handleQuantityChange = (id: number, change: number) => {
    const item = cartItems.find(item => item.id === id)
    if (item) {
      const newQuantity = Math.max(1, item.quantity + change)
      updateQuantity(id, newQuantity)
      setCartItems(prev => 
        prev.map(item => 
          item.id === id ? { ...item, quantity: newQuantity } : item
        )
      )
    }
  }

  const toggleItemSelection = (id: number) => {
    setCartItems((items) => items.map((item) => (item.id === id ? { ...item, selected: !item.selected } : item)))
  }

  const handleRemoveItem = (id: number) => {
    removeFromCart(id)
    setCartItems(prev => prev.filter(item => item.id !== id))
  }

  const selectedItems = cartItems.filter((item) => item.selected)
  const totalAmount = selectedItems.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const [showCheckout, setShowCheckout] = useState(false)
  const [customerInfo, setCustomerInfo] = useState({
    name: "",
    email: "",
    phone: "",
    address: ""
  })
  const [isProcessing, setIsProcessing] = useState(false)

  // Initialize customer info with user data
  useEffect(() => {
    if (user) {
      setCustomerInfo({
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
        address: ""
      })
    }
  }, [user])

  const handleOrder = () => {
    if (selectedItems.length === 0) {
      alert("Vui lòng chọn sản phẩm để đặt hàng!")
      return
    }

    if (!user) {
      alert("Vui lòng đăng nhập để đặt hàng!")
      router.push('/login')
      return
    }
    
    setShowCheckout(true)
  }

  const handleCheckout = async () => {
    if (!customerInfo.name || !customerInfo.email || !customerInfo.phone || !customerInfo.address) {
      alert("Vui lòng điền đầy đủ thông tin giao hàng!")
      return
    }

    setIsProcessing(true)
    
    // Simulate API call
    setTimeout(() => {
      // Add to order history
      const orderId = addOrder(selectedItems, customerInfo)
      
      // Remove ordered items from cart
      selectedItems.forEach(item => {
        removeFromCart(item.id)
      })
      
      setIsProcessing(false)
      setShowCheckout(false)
      
      // Redirect to profile to see order history
      setTimeout(() => {
        router.push('/profile')
      }, 2000)
    }, 2000)
  }

  if (cartItems.length === 0) {
    return (
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold mb-8 flex items-center gap-2">
          🛒 Giỏ Hàng Của Bạn
        </h1>
        <Card>
          <CardContent className="p-8 text-center">
            <div className="text-6xl mb-4">🛒</div>
            <p className="text-gray-500 text-lg mb-2">Giỏ hàng của bạn đang trống</p>
            <p className="text-gray-400 text-sm mb-6">Hãy thêm một số sản phẩm tuyệt vời vào giỏ hàng!</p>
            <Button 
              onClick={() => router.push('/')}
              className="bg-orange-400 hover:bg-orange-500 px-8 py-3 rounded-full"
            >
              Tiếp Tục Mua Sắm
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-8 flex items-center gap-2">
        🛒 Giỏ Hàng Của Bạn
      </h1>

      <Card>
        <CardContent className="p-0">
          {/* Table Header */}
          <div className="bg-gray-100 px-6 py-4 grid grid-cols-8 gap-4 text-sm font-medium border-b">
            <span>Chọn</span>
            <span>ID</span>
            <span>Hình ảnh</span>
            <span>Tên sản phẩm</span>
            <span>Giá</span>
            <span>Số lượng</span>
            <span>Tổng</span>
            <span>Thao tác</span>
          </div>

          {/* Cart Items */}
          {cartItems.map((item) => (
            <div key={item.id} className="px-6 py-4 grid grid-cols-8 gap-4 items-center border-b last:border-b-0">
              <div className="flex items-center">
                <Checkbox
                  checked={item.selected}
                  onCheckedChange={() => toggleItemSelection(item.id)}
                  className="data-[state=checked]:bg-purple-600 data-[state=checked]:border-purple-600"
                />
              </div>

              <span className="text-sm">{item.id}</span>

              <div className="w-16 h-16">
                <img src={item.image || "/placeholder.svg"} alt={item.name} className="w-full h-full object-contain" />
              </div>

              <span className="text-sm font-medium">{item.name}</span>

              <span className="text-sm">${item.price}</span>

              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleQuantityChange(item.id, -1)}
                  className="w-8 h-8 p-0 border-purple-600 text-purple-600 hover:bg-purple-50"
                >
                  <Minus className="w-4 h-4" />
                </Button>
                <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleQuantityChange(item.id, 1)}
                  className="w-8 h-8 p-0 border-purple-600 text-purple-600 hover:bg-purple-50"
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>

              <span className="text-sm font-bold">${(item.price * item.quantity).toFixed(2)}</span>

              <Button
                variant="outline"
                size="sm"
                onClick={() => handleRemoveItem(item.id)}
                className="w-8 h-8 p-0 border-red-500 text-red-500 hover:bg-red-50"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          ))}

          {/* Order Summary */}
          <div className="px-6 py-6 bg-gray-50">
            <div className="flex items-center justify-between mb-4">
              <span className="text-lg font-medium">
                Đã chọn: {selectedItems.length} sản phẩm | Tổng tiền: ${totalAmount.toFixed(2)}
              </span>
            </div>

            <div className="flex justify-end gap-4">
              <Button 
                onClick={() => router.push('/')}
                variant="outline" 
                className="px-6 py-2 rounded-full"
              >
                Tiếp Tục Mua Sắm
              </Button>
              <Button 
                onClick={handleOrder} 
                className="bg-orange-400 hover:bg-orange-500 text-white px-8 py-2 rounded-full transform hover:scale-105 transition-all duration-300"
                disabled={selectedItems.length === 0}
              >
                THANH TOÁN
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Checkout Modal */}
      {showCheckout && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setShowCheckout(false)}
          />
          
          {/* Modal */}
          <Card className="relative w-full max-w-4xl mx-4 max-h-[95vh] overflow-y-auto bg-white rounded-3xl shadow-2xl animate-fade-in-up">
            <CardContent className="p-0">
              {/* Header */}
              <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white p-6 rounded-t-3xl">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-bold flex items-center gap-2">
                      🛒 Thanh Toán Đơn Hàng
                    </h2>
                    <p className="text-orange-100 mt-1">Hoàn tất đơn hàng trong 2 phút</p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowCheckout(false)}
                    className="text-white hover:bg-white/20 rounded-full w-10 h-10"
                  >
                    <X className="w-5 h-5" />
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
                {/* Order Summary */}
                <div>
                  <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                    📋 Tóm Tắt Đơn Hàng
                  </h3>
                  
                  <div className="space-y-4 mb-6">
                    {selectedItems.map((item) => (
                      <div key={item.id} className="flex gap-4 p-4 bg-gray-50 rounded-xl">
                        <img 
                          src={item.image} 
                          alt={item.name}
                          className="w-16 h-16 object-cover rounded-xl"
                        />
                        <div className="flex-1">
                          <h4 className="font-bold">{item.name}</h4>
                          <p className="text-sm text-gray-600">{item.brand} • {item.category}</p>
                          <div className="flex items-center justify-between mt-2">
                            <span className="text-sm">Số lượng: {item.quantity}</span>
                            <span className="font-bold text-orange-600">${(item.price * item.quantity).toFixed(2)}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Order Calculation */}
                  <Card className="border-orange-200">
                    <CardContent className="p-4">
                      <h4 className="font-bold mb-4">Chi Tiết Thanh Toán</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Tạm tính ({selectedItems.length} sản phẩm)</span>
                          <span>${totalAmount.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Phí vận chuyển</span>
                          <span>$10.00</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Thuế (10%)</span>
                          <span>${(totalAmount * 0.1).toFixed(2)}</span>
                        </div>
                        <div className="border-t pt-2 flex justify-between font-bold text-lg">
                          <span>Tổng cộng</span>
                          <span className="text-orange-600">${(totalAmount + 10 + totalAmount * 0.1).toFixed(2)}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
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
                        <span>💰 Thanh toán khi nhận hàng (COD)</span>
                      </label>
                      <label className="flex items-center gap-3 p-3 border rounded-xl cursor-pointer hover:bg-gray-50 opacity-50">
                        <input type="radio" name="payment" disabled />
                        <span>💳 Thẻ tín dụng (Sắp có)</span>
                      </label>
                    </div>
                  </div>

                  {/* Checkout Button */}
                  <Button
                    onClick={handleCheckout}
                    disabled={isProcessing}
                    className="w-full mt-8 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white py-4 text-lg font-bold rounded-xl transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                  >
                    {isProcessing ? (
                      <div className="flex items-center gap-2">
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        Đang xử lý...
                      </div>
                    ) : (
                      `Đặt Hàng - $${(totalAmount + 10 + totalAmount * 0.1).toFixed(2)}`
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
      )}
    </div>
  )
}