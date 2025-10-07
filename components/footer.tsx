"use client"

import { Sparkles, ArrowUp } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative bg-gradient-to-br from-gray-900 via-slate-800 to-black text-white mt-16 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-32 h-32 bg-orange-500/10 rounded-full blur-2xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-blue-500/10 rounded-full blur-2xl animate-pulse animation-delay-200"></div>
        <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-red-500/10 rounded-full blur-2xl animate-pulse animation-delay-400"></div>
      </div>

      <div className="relative container mx-auto px-4 py-12">
        {/* Top Section with Logo */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-red-500 rounded-xl flex items-center justify-center shadow-lg transform hover:rotate-12 transition-transform duration-300">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
                CYBERSOFT
              </h2>
              <p className="text-sm text-gray-400">Premium Sneakers</p>
            </div>
          </div>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Step into excellence with our curated collection of premium sneakers. 
            From street style to athletic performance, find your perfect pair.
          </p>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="animate-fade-in-up">
            <h3 className="font-bold mb-6 text-lg bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">GET HELP</h3>
            <ul className="space-y-3 text-sm">
              {["Home", "Nike", "Adidas", "Contact"].map((item, index) => (
                <li key={item} className="animate-fade-in-up" style={{ animationDelay: `${index * 100}ms` }}>
                  <a href="#" className="text-gray-300 hover:text-orange-400 transition-all duration-300 transform hover:translate-x-2 inline-block">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="animate-fade-in-up animation-delay-200">
            <h3 className="font-bold mb-6 text-lg bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">SUPPORT</h3>
            <ul className="space-y-3 text-sm">
              {["About", "Contact", "Help", "Phone"].map((item, index) => (
                <li key={item} className="animate-fade-in-up" style={{ animationDelay: `${(index + 4) * 100}ms` }}>
                  <a href="#" className="text-gray-300 hover:text-orange-400 transition-all duration-300 transform hover:translate-x-2 inline-block">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="animate-fade-in-up animation-delay-400">
            <h3 className="font-bold mb-6 text-lg bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">ACCOUNT</h3>
            <ul className="space-y-3 text-sm">
              {["Register", "Login", "Profile", "Orders"].map((item, index) => (
                <li key={item} className="animate-fade-in-up" style={{ animationDelay: `${(index + 8) * 100}ms` }}>
                  <a href="#" className="text-gray-300 hover:text-orange-400 transition-all duration-300 transform hover:translate-x-2 inline-block">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="animate-fade-in-up animation-delay-600">
            <h3 className="font-bold mb-6 text-lg bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">FOLLOW US</h3>
            <div className="flex gap-4 mb-6">
              {["📘", "📷", "🐦", "📺"].map((emoji, index) => (
                <button 
                  key={index}
                  className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-lg hover:bg-orange-400 hover:scale-110 transition-all duration-300 transform"
                  style={{ animationDelay: `${(index + 12) * 100}ms` }}
                >
                  {emoji}
                </button>
              ))}
            </div>
            <Button 
              onClick={scrollToTop}
              className="bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white rounded-full transform hover:scale-105 transition-all duration-300 shadow-lg"
            >
              <ArrowUp className="w-4 h-4 mr-2" />
              Back to Top
            </Button>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-700/50 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-gray-400 animate-fade-in-up">
              © 2025 Cybersoft All Rights Reserved | Design Theme by Hayden.
            </div>
            <div className="flex gap-6 text-sm text-gray-400 animate-fade-in-up animation-delay-200">
              <a href="#" className="hover:text-orange-400 transition-colors duration-300">Privacy Policy</a>
              <a href="#" className="hover:text-orange-400 transition-colors duration-300">Terms of Service</a>
              <a href="#" className="hover:text-orange-400 transition-colors duration-300">Cookies</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
