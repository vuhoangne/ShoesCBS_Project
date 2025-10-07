"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { User, Mail, Phone, Edit, Save, X, Camera, ShoppingBag, Heart, Settings } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Header } from "@/components/header"
import { DebugPanel } from "@/components/debug-panel"
import { useAuth } from "@/contexts/auth-context"
import { useOrders } from "@/contexts/order-context"
import { useFavorites } from "@/contexts/favorites-context"

export default function ProfilePage() {
  const router = useRouter()
  const { user, isAuthenticated, updateProfile, logout } = useAuth()
  const { getTotalOrders, getTotalSpent, getCurrentUserOrders } = useOrders()
  const { getTotalFavorites } = useFavorites()
  const [isEditing, setIsEditing] = useState(false)
  const [activeTab, setActiveTab] = useState<'profile' | 'orders' | 'favorites'>('profile')
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    gender: "male" as "male" | "female"
  })

  useEffect(() => {
    if (!isAuthenticated) {
      // Show login required notification
      const notification = document.createElement('div')
      notification.className = 'fixed top-4 right-4 bg-red-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-slide-in-right'
      notification.innerHTML = `
        <div class="flex items-center gap-2">
          <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"></path>
          </svg>
          <span>Vui lòng đăng nhập để xem profile!</span>
        </div>
      `
      document.body.appendChild(notification)
      
      setTimeout(() => {
        notification.remove()
        router.push('/login')
      }, 2000)
      return
    }

    if (user) {
      setFormData({
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
        gender: user.gender || "male"
      })
    }
  }, [isAuthenticated, user, router])

  const handleSave = () => {
    updateProfile(formData)
    setIsEditing(false)
    
    // Show success notification
    const notification = document.createElement('div')
    notification.className = 'fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-slide-in-right'
    notification.innerHTML = `
      <div class="flex items-center gap-2">
        <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
        </svg>
        <span>Cập nhật profile thành công!</span>
      </div>
    `
    document.body.appendChild(notification)
    
    setTimeout(() => {
      notification.remove()
    }, 3000)
  }

  const handleCancel = () => {
    if (user) {
      setFormData({
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
        gender: user.gender || "male"
      })
    }
    setIsEditing(false)
  }

  if (!isAuthenticated || !user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Đang kiểm tra đăng nhập...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="container mx-auto px-4 py-8 mt-20 pb-20">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Hồ Sơ Cá Nhân</h1>
            <p className="text-gray-600">Quản lý thông tin tài khoản của bạn</p>
          </div>

          {/* Tabs */}
          <div className="mb-8">
            <div className="flex gap-4 border-b">
              <button
                onClick={() => setActiveTab('profile')}
                className={`pb-4 px-2 font-medium transition-colors ${
                  activeTab === 'profile'
                    ? 'text-blue-600 border-b-2 border-blue-600'
                    : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                Thông Tin Cá Nhân
              </button>
              <button
                onClick={() => setActiveTab('orders')}
                className={`pb-4 px-2 font-medium transition-colors ${
                  activeTab === 'orders'
                    ? 'text-blue-600 border-b-2 border-blue-600'
                    : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                Lịch Sử Đơn Hàng ({getTotalOrders()})
              </button>
              <button
                onClick={() => setActiveTab('favorites')}
                className={`pb-4 px-2 font-medium transition-colors ${
                  activeTab === 'favorites'
                    ? 'text-blue-600 border-b-2 border-blue-600'
                    : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                Sản Phẩm Yêu Thích ({getTotalFavorites()})
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {activeTab === 'profile' && (
                <Card className="shadow-lg border-0 rounded-2xl">
                  <CardContent className="p-8">
                  <div className="flex items-center justify-between mb-8">
                    <h2 className="text-2xl font-bold text-gray-900">Thông Tin Cá Nhân</h2>
                    {!isEditing ? (
                      <Button
                        onClick={() => setIsEditing(true)}
                        className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-6"
                      >
                        <Edit className="w-4 h-4 mr-2" />
                        Chỉnh sửa
                      </Button>
                    ) : (
                      <div className="flex gap-2">
                        <Button
                          onClick={handleSave}
                          className="bg-green-600 hover:bg-green-700 text-white rounded-full px-4"
                        >
                          <Save className="w-4 h-4 mr-2" />
                          Lưu
                        </Button>
                        <Button
                          onClick={handleCancel}
                          variant="outline"
                          className="rounded-full px-4"
                        >
                          <X className="w-4 h-4 mr-2" />
                          Hủy
                        </Button>
                      </div>
                    )}
                  </div>

                  {/* Avatar */}
                  <div className="flex items-center mb-8">
                    <div className="relative">
                      <img
                        src={user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=random`}
                        alt={user.name}
                        className="w-24 h-24 rounded-full object-cover border-4 border-gray-200"
                      />
                      <button className="absolute bottom-0 right-0 bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700 transition-colors">
                        <Camera className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="ml-6">
                      <h3 className="text-xl font-bold text-gray-900">{user.name}</h3>
                      <p className="text-gray-600">{user.email}</p>
                      <span className="inline-block bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full mt-2">
                        Tài khoản đã xác thực
                      </span>
                    </div>
                  </div>

                  {/* Form */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Họ và tên
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <Input
                          type="text"
                          value={formData.name}
                          onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                          disabled={!isEditing}
                          className="pl-10 rounded-xl"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <Input
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                          disabled={!isEditing}
                          className="pl-10 rounded-xl"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Số điện thoại
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <Input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                          disabled={!isEditing}
                          className="pl-10 rounded-xl"
                          placeholder="Chưa cập nhật"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Giới tính
                      </label>
                      <div className="flex gap-4 mt-3">
                        <label className="flex items-center">
                          <input
                            type="radio"
                            name="gender"
                            value="male"
                            checked={formData.gender === "male"}
                            onChange={(e) => setFormData(prev => ({ ...prev, gender: e.target.value as "male" | "female" }))}
                            disabled={!isEditing}
                            className="mr-2 text-blue-600"
                          />
                          Nam
                        </label>
                        <label className="flex items-center">
                          <input
                            type="radio"
                            name="gender"
                            value="female"
                            checked={formData.gender === "female"}
                            onChange={(e) => setFormData(prev => ({ ...prev, gender: e.target.value as "male" | "female" }))}
                            disabled={!isEditing}
                            className="mr-2 text-blue-600"
                          />
                          Nữ
                        </label>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
              )}

              {activeTab === 'orders' && (
                <Card className="shadow-lg border-0 rounded-2xl">
                  <CardContent className="p-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Lịch Sử Đơn Hàng</h2>
                    {getCurrentUserOrders().length > 0 ? (
                      <div className="space-y-4">
                        {getCurrentUserOrders().map((order) => (
                          <div key={order.id} className="border rounded-xl p-6 hover:shadow-md transition-shadow">
                            <div className="flex justify-between items-start mb-4">
                              <div>
                                <h3 className="font-bold text-lg">Đơn hàng #{order.id}</h3>
                                <p className="text-gray-600 text-sm">
                                  {new Date(order.orderDate).toLocaleDateString('vi-VN')}
                                </p>
                              </div>
                              <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                                order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                order.status === 'confirmed' ? 'bg-blue-100 text-blue-800' :
                                order.status === 'shipping' ? 'bg-purple-100 text-purple-800' :
                                order.status === 'delivered' ? 'bg-green-100 text-green-800' :
                                'bg-red-100 text-red-800'
                              }`}>
                                {order.status === 'pending' ? 'Chờ xác nhận' :
                                 order.status === 'confirmed' ? 'Đã xác nhận' :
                                 order.status === 'shipping' ? 'Đang giao' :
                                 order.status === 'delivered' ? 'Đã giao' : 'Đã hủy'}
                              </span>
                            </div>
                            <div className="space-y-2 mb-4">
                              {order.items.map((item) => (
                                <div key={item.id} className="flex items-center gap-4">
                                  <img src={item.image} alt={item.name} className="w-12 h-12 object-cover rounded" />
                                  <div className="flex-1">
                                    <p className="font-medium">{item.name}</p>
                                    <p className="text-sm text-gray-600">
                                      ${item.price} x {item.quantity}
                                    </p>
                                  </div>
                                  <span className="font-bold">${(item.price * item.quantity).toFixed(2)}</span>
                                </div>
                              ))}
                            </div>
                            <div className="border-t pt-4 flex justify-between items-center">
                              <span className="text-gray-600">Tổng cộng:</span>
                              <span className="text-xl font-bold text-green-600">${order.totalAmount.toFixed(2)}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-12">
                        <div className="text-6xl mb-4">📦</div>
                        <p className="text-gray-500 text-lg mb-2">Chưa có đơn hàng nào</p>
                        <p className="text-gray-400 text-sm mb-6">Hãy mua sắm để tạo đơn hàng đầu tiên!</p>
                        <Button onClick={() => router.push('/')} className="bg-blue-600 hover:bg-blue-700">
                          Mua Sắm Ngay
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}

              {activeTab === 'favorites' && (
                <Card className="shadow-lg border-0 rounded-2xl">
                  <CardContent className="p-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Sản Phẩm Yêu Thích</h2>
                    {user && getTotalFavorites() > 0 ? (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Favorites will be populated by FavoritesContext */}
                        <div className="text-center py-12 col-span-full">
                          <div className="text-6xl mb-4">💖</div>
                          <p className="text-gray-500 text-lg mb-2">Danh sách yêu thích đang được cập nhật</p>
                          <p className="text-gray-400 text-sm">Hãy thêm sản phẩm vào yêu thích để xem tại đây!</p>
                        </div>
                      </div>
                    ) : (
                      <div className="text-center py-12">
                        <div className="text-6xl mb-4">💔</div>
                        <p className="text-gray-500 text-lg mb-2">Chưa có sản phẩm yêu thích</p>
                        <p className="text-gray-400 text-sm mb-6">Hãy thêm sản phẩm vào danh sách yêu thích!</p>
                        <Button onClick={() => router.push('/')} className="bg-pink-600 hover:bg-pink-700">
                          Khám Phá Sản Phẩm
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Quick Actions */}
              <Card className="shadow-lg border-0 rounded-2xl">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Thao Tác Nhanh</h3>
                  <div className="space-y-3">
                    <Button
                      onClick={() => router.push('/cart')}
                      variant="outline"
                      className="w-full justify-start rounded-xl"
                    >
                      <ShoppingBag className="w-4 h-4 mr-3" />
                      Giỏ hàng của tôi
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full justify-start rounded-xl"
                    >
                      <Heart className="w-4 h-4 mr-3" />
                      Sản phẩm yêu thích
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full justify-start rounded-xl"
                    >
                      <Settings className="w-4 h-4 mr-3" />
                      Cài đặt tài khoản
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Account Stats */}
              <Card className="shadow-lg border-0 rounded-2xl">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Thống Kê</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Đơn hàng</span>
                      <span className="font-bold text-blue-600">{getTotalOrders()}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Yêu thích</span>
                      <span className="font-bold text-pink-600">{getTotalFavorites()}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Tổng chi tiêu</span>
                      <span className="font-bold text-green-600">${getTotalSpent().toFixed(2)}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Logout */}
              <Button
                onClick={logout}
                variant="outline"
                className="w-full border-red-200 text-red-600 hover:bg-red-50 hover:border-red-300 rounded-xl"
              >
                Đăng xuất
              </Button>
            </div>
          </div>
        </div>
      </main>

      {process.env.NODE_ENV === 'development' && <DebugPanel />}
    </div>
  )
}