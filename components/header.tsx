"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Search, User, ShoppingCart, Menu, X, Sparkles, Crown, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import { useRouter, usePathname } from "next/navigation"
import { useCart } from "@/contexts/cart-context"
import { useAuth } from "@/contexts/auth-context"

export function Header() {
  const [searchQuery, setSearchQuery] = useState("")
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const router = useRouter()
  const pathname = usePathname()
  const { getTotalItems } = useCart()
  const { user, isAuthenticated, isHydrated, logout } = useAuth()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`)
    }
  }

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/men", label: "Men" },
    { href: "/women", label: "Women" },
    { href: "/kid", label: "Kids" },
    { href: "/sport", label: "Sport" },
  ]

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isScrolled 
        ? 'bg-black/95 backdrop-blur-lg shadow-2xl border-b border-orange-500/20' 
        : 'bg-gradient-to-r from-black via-gray-900 to-black'
    }`}>
      <div className="container mx-auto px-4">
        {/* Single Row Layout */}
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-red-500 rounded-xl transform group-hover:rotate-12 transition-transform duration-300 flex items-center justify-center shadow-lg">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
                CYBERSOFT
              </span>
              <span className="text-xs text-gray-400 -mt-1">Premium Sneakers</span>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                <Button
                  variant="ghost"
                  className={`relative text-white hover:text-orange-400 hover:bg-orange-400/10 rounded-xl transition-all duration-300 transform hover:scale-105 px-4 py-2 ${
                    pathname === item.href 
                      ? 'text-orange-400 bg-orange-400/10 shadow-lg' 
                      : ''
                  }`}
                >
                  {item.label}
                  {pathname === item.href && (
                    <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-6 h-1 bg-gradient-to-r from-orange-400 to-red-500 rounded-full"></div>
                  )}
                </Button>
              </Link>
            ))}
          </nav>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="hidden md:flex">
            <div className="relative group">
              <Input
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-64 pl-10 pr-4 py-2 bg-gray-800/50 border-gray-600 rounded-xl text-white placeholder-gray-400 focus:border-orange-400 focus:ring-2 focus:ring-orange-400/20 transition-all duration-300 backdrop-blur-sm"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-orange-400 transition-colors" />
            </div>
          </form>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            {/* Cart */}
            <Link href="/cart">
              <Button 
                variant="ghost" 
                size="sm" 
                className="relative text-white hover:text-orange-400 hover:bg-orange-400/10 rounded-xl transition-all duration-300 transform hover:scale-105"
              >
                <ShoppingCart className="w-5 h-5" />
                <span className="absolute -top-2 -right-2 bg-gradient-to-r from-orange-400 to-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold shadow-lg">
                  {isHydrated ? getTotalItems() : 0}
                </span>
              </Button>
            </Link>

            {/* Profile & Auth - Only render after hydration */}
            {!isHydrated ? (
              <div className="hidden lg:flex items-center gap-2">
                <div className="w-20 h-8 bg-gray-200 animate-pulse rounded"></div>
                <div className="w-20 h-8 bg-gray-200 animate-pulse rounded"></div>
              </div>
            ) : isAuthenticated ? (
              <div className="hidden lg:flex items-center gap-2">
                {/* User Info */}
                <div className="flex items-center gap-2 text-white">
                  <img
                    src={user?.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.name || '')}&background=random`}
                    alt={user?.name}
                    className="w-8 h-8 rounded-full border-2 border-orange-400"
                  />
                  <span className="text-sm font-medium">{user?.name}</span>
                </div>
                
                {/* Profile Button */}
                <Link href="/profile">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="text-white hover:text-orange-400 hover:bg-orange-400/10 rounded-xl transition-all duration-300 transform hover:scale-105"
                  >
                    <User className="w-4 h-4 mr-2" />
                    Profile
                  </Button>
                </Link>

                {/* Logout Button */}
                <Button 
                  onClick={logout}
                  variant="outline" 
                  size="sm" 
                  className="border-red-400/50 text-red-400 hover:bg-red-400 hover:text-white rounded-xl transition-all duration-300 transform hover:scale-105"
                >
                  Đăng xuất
                </Button>
              </div>
            ) : (
              /* Auth Buttons */
              <div className="hidden lg:flex items-center gap-2">
                <Link href="/login">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="border-orange-400/50 text-orange-400 hover:bg-orange-400 hover:text-black rounded-xl transition-all duration-300 transform hover:scale-105"
                  >
                    Đăng nhập
                  </Button>
                </Link>
                <Link href="/register">
                  <Button 
                    size="sm" 
                    className="bg-gradient-to-r from-orange-400 to-red-500 hover:from-orange-500 hover:to-red-600 text-white rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg"
                  >
                    Đăng ký
                  </Button>
                </Link>
              </div>
            )}

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden text-white hover:text-orange-400 rounded-xl"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden transition-all duration-300 overflow-hidden ${
        isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
      }`}>
        <div className="bg-gray-900/95 backdrop-blur-lg border-t border-gray-700/50">
          <div className="container mx-auto px-4 py-4">
            {/* Mobile Search */}
            <form onSubmit={handleSearch} className="mb-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-gray-800 border-gray-600 text-white placeholder-gray-400 rounded-xl"
                />
              </div>
            </form>

            {/* Mobile Navigation */}
            <div className="grid grid-cols-2 gap-2 mb-4">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href} onClick={() => setIsMobileMenuOpen(false)}>
                  <Button
                    variant="ghost"
                    className={`w-full justify-start text-white hover:text-orange-400 hover:bg-orange-400/10 rounded-xl ${
                      pathname === item.href ? 'text-orange-400 bg-orange-400/10' : ''
                    }`}
                  >
                    {item.label}
                  </Button>
                </Link>
              ))}
            </div>

            {/* Mobile Auth - Only render after hydration */}
            <div className="flex gap-2 pt-4 border-t border-gray-700/50">
              {!isHydrated ? (
                <div className="flex gap-2 w-full">
                  <div className="flex-1 h-10 bg-gray-200 animate-pulse rounded-xl"></div>
                  <div className="flex-1 h-10 bg-gray-200 animate-pulse rounded-xl"></div>
                </div>
              ) : isAuthenticated ? (
                <>
                  <Link href="/profile" className="flex-1" onClick={() => setIsMobileMenuOpen(false)}>
                    <Button variant="outline" className="w-full border-gray-600 text-white hover:bg-gray-700 rounded-xl">
                      <User className="w-4 h-4 mr-2" />
                      Profile
                    </Button>
                  </Link>
                  <Button 
                    onClick={() => {
                      logout()
                      setIsMobileMenuOpen(false)
                    }}
                    variant="outline" 
                    className="flex-1 border-red-400/50 text-red-400 hover:bg-red-400 hover:text-white rounded-xl"
                  >
                    Đăng xuất
                  </Button>
                </>
              ) : (
                <>
                  <Link href="/login" className="flex-1" onClick={() => setIsMobileMenuOpen(false)}>
                    <Button variant="outline" className="w-full border-orange-400/50 text-orange-400 hover:bg-orange-400 hover:text-black rounded-xl">
                      Đăng nhập
                    </Button>
                  </Link>
                  <Link href="/register" className="flex-1" onClick={() => setIsMobileMenuOpen(false)}>
                    <Button className="w-full bg-gradient-to-r from-orange-400 to-red-500 hover:from-orange-500 hover:to-red-600 text-white rounded-xl">
                      Đăng ký
                    </Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
