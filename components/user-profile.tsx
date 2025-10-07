"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

// Mock user data
const userData = {
  email: "user@example.com",
  name: "John Doe",
  phone: "+1234567890",
  password: "********",
  gender: "male",
  avatar: "/placeholder.svg?height=100&width=100",
}

// Mock order history data
const orderHistory = [
  {
    id: 1,
    date: "08 - 19 - 2020",
    items: [
      {
        id: 1,
        name: "Product 1",
        image: "/black-adidas-prophere-sneaker.jpg",
        price: 1000,
        quantity: 1,
        total: 1000,
      },
    ],
  },
  {
    id: 2,
    date: "08 - 18 - 2020",
    items: [
      {
        id: 1,
        name: "Product 1",
        image: "/black-adidas-prophere-sneaker.jpg",
        price: 1000,
        quantity: 1,
        total: 1000,
      },
    ],
  },
]

export function UserProfile() {
  const [formData, setFormData] = useState(userData)
  const [activeTab, setActiveTab] = useState("profile")

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleGenderChange = (value: string) => {
    setFormData({
      ...formData,
      gender: value,
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Profile updated:", formData)
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-purple-600 text-white px-6 py-3 rounded-t-lg">
        <h1 className="text-xl font-bold">Profile</h1>
      </div>

      <Card className="rounded-t-none">
        <CardContent className="p-6">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="profile">Profile</TabsTrigger>
              <TabsTrigger value="history">Order history</TabsTrigger>
            </TabsList>

            <TabsContent value="profile" className="space-y-6">
              <div className="flex items-start gap-6">
                {/* Avatar Section */}
                <div className="flex flex-col items-center space-y-4">
                  <Avatar className="w-24 h-24">
                    <AvatarImage src={formData.avatar || "/placeholder.svg"} alt="Profile" />
                    <AvatarFallback className="bg-orange-400 text-white text-2xl">
                      {formData.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                </div>

                {/* Profile Form */}
                <form onSubmit={handleSubmit} className="flex-1 space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="bg-gray-100"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="name">Name</Label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="bg-gray-100"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone</Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="bg-gray-100"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="password">Password</Label>
                      <Input
                        id="password"
                        name="password"
                        type="password"
                        value={formData.password}
                        onChange={handleInputChange}
                        className="bg-gray-100"
                      />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label>Gender</Label>
                    <RadioGroup value={formData.gender} onValueChange={handleGenderChange} className="flex gap-6">
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="male" id="profile-male" />
                        <Label htmlFor="profile-male">Male</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="female" id="profile-female" />
                        <Label htmlFor="profile-female">Female</Label>
                      </div>
                    </RadioGroup>
                  </div>

                  <div className="flex justify-end pt-4">
                    <Button type="submit" className="bg-purple-600 hover:bg-purple-700 text-white px-8">
                      Update
                    </Button>
                  </div>
                </form>
              </div>
            </TabsContent>

            <TabsContent value="history" className="space-y-6">
              <div className="space-y-6">
                {orderHistory.map((order) => (
                  <div key={order.id} className="space-y-4">
                    <div className="text-sm text-purple-600 font-medium">+ Orders have been placed on {order.date}</div>

                    <div className="bg-gray-50 rounded-lg overflow-hidden">
                      <div className="bg-gray-200 px-4 py-2 grid grid-cols-5 gap-4 text-sm font-medium">
                        <span>id</span>
                        <span>img</span>
                        <span>name</span>
                        <span>price</span>
                        <span>quantity</span>
                        <span>total</span>
                      </div>

                      {order.items.map((item, index) => (
                        <div
                          key={index}
                          className="px-4 py-3 grid grid-cols-6 gap-4 items-center border-b border-gray-200 last:border-b-0"
                        >
                          <span className="text-sm">{item.id}</span>
                          <div className="w-12 h-12">
                            <img
                              src={item.image || "/placeholder.svg"}
                              alt={item.name}
                              className="w-full h-full object-contain"
                            />
                          </div>
                          <span className="text-sm">{item.name}</span>
                          <span className="text-sm">{item.price}</span>
                          <span className="text-sm">{item.quantity}</span>
                          <span className="text-sm font-medium">{item.total}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}

                {/* Pagination */}
                <div className="flex justify-center space-x-2 pt-4">
                  <Button variant="outline" size="sm" className="w-8 h-8 p-0 bg-transparent">
                    1
                  </Button>
                  <Button variant="outline" size="sm" className="w-8 h-8 p-0 bg-transparent">
                    2
                  </Button>
                  <Button variant="outline" size="sm" className="w-8 h-8 p-0 bg-transparent">
                    3
                  </Button>
                  <Button variant="outline" size="sm" className="w-8 h-8 p-0 bg-transparent">
                    4
                  </Button>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
