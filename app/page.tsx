import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { ArrowRight, Star, Zap, Crown, Sparkles, TrendingUp, Users, Award } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-800 to-black">
      <Header />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-24 pb-16">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-orange-500/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute top-40 right-20 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse animation-delay-200"></div>
          <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-gray-500/20 rounded-full blur-3xl animate-pulse animation-delay-400"></div>
        </div>

        <div className="relative container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500/20 to-red-500/20 backdrop-blur-sm border border-orange-500/30 rounded-full px-6 py-3 mb-8">
              <Crown className="w-5 h-5 text-orange-400" />
              <span className="text-white font-medium">Premium Sneaker Collection</span>
              <Sparkles className="w-5 h-5 text-orange-400 animate-pulse" />
            </div>

            {/* Main Heading */}
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 animate-fade-in-up">
              <span className="bg-gradient-to-r from-white via-gray-200 to-blue-200 bg-clip-text text-transparent">
                Step Into
              </span>
              <br />
              <span className="bg-gradient-to-r from-orange-400 via-red-400 to-yellow-400 bg-clip-text text-transparent animate-gradient">
                Excellence
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed animate-fade-in-up animation-delay-200">
              Discover the world's most exclusive sneaker collections. From limited editions to everyday essentials, 
              find your perfect pair and express your unique style.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16 animate-fade-in-up animation-delay-400">
              <Link href="/men">
                <Button className="bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white px-8 py-4 text-lg rounded-full transform hover:scale-105 transition-all duration-300 shadow-2xl">
                  <Zap className="w-5 h-5 mr-2" />
                  Explore Collection
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link href="/sport">
                <Button variant="outline" className="border-2 border-orange-400/50 text-orange-400 hover:bg-orange-400/10 px-8 py-4 text-lg rounded-full transform hover:scale-105 transition-all duration-300 backdrop-blur-sm">
                  Watch Story
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto animate-fade-in-up animation-delay-600">
              <div className="text-center">
                <div className="text-3xl font-bold text-white mb-2">50K+</div>
                <div className="text-gray-400">Happy Customers</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white mb-2">1000+</div>
                <div className="text-gray-400">Premium Styles</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white mb-2">99%</div>
                <div className="text-gray-400">Satisfaction Rate</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Shop by <span className="bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">Category</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Find the perfect sneakers for every occasion and style preference
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { 
                title: "Men's Collection", 
                href: "/men", 
                image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
                gradient: "from-blue-600 to-cyan-600",
                icon: "👨"
              },
              { 
                title: "Women's Collection", 
                href: "/women", 
                image: "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?w=400&h=400&fit=crop",
                gradient: "from-pink-600 to-rose-600",
                icon: "👩"
              },
              { 
                title: "Kids Collection", 
                href: "/kid", 
                image: "https://images.unsplash.com/photo-1514989940723-e8e51635b782?w=400&h=400&fit=crop",
                gradient: "from-yellow-600 to-orange-600",
                icon: "👶"
              },
              { 
                title: "Sport Collection", 
                href: "/sport", 
                image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
                gradient: "from-green-600 to-emerald-600",
                icon: "⚽"
              }
            ].map((category, index) => (
              <Link key={category.title} href={category.href}>
                <Card className="group bg-white/5 backdrop-blur-sm border border-white/10 hover:border-white/20 rounded-3xl overflow-hidden transform hover:scale-105 hover:-translate-y-2 transition-all duration-500 animate-fade-in-up" style={{ animationDelay: `${index * 150}ms` }}>
                  <CardContent className="p-0">
                    <div className="relative overflow-hidden">
                      <img 
                        src={category.image} 
                        alt={category.title}
                        className="w-full h-48 object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-110"
                      />
                      
                      {/* Subtle bottom gradient only */}
                      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                      
                      {/* Hover overlay with blur effect */}
                      <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-0 group-hover:opacity-20 transition-all duration-500 backdrop-blur-[1px]`}></div>
                      
                      {/* Content positioned at bottom */}
                      <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="text-2xl">{category.icon}</div>
                            <h3 className="text-lg font-bold">{category.title}</h3>
                          </div>
                          <ArrowRight className="w-5 h-5 text-white/80 transform translate-x-2 group-hover:translate-x-0 group-hover:text-white transition-all duration-300" />
                        </div>
                      </div>
                      
                      {/* Animated border */}
                      <div className={`absolute inset-0 border-2 border-transparent group-hover:border-gradient-to-r ${category.gradient} rounded-3xl transition-all duration-300 opacity-0 group-hover:opacity-100`}></div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Why Choose <span className="bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">CYBERSOFT</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Award className="w-12 h-12 text-yellow-400" />,
                title: "Premium Quality",
                description: "Only authentic, high-quality sneakers from top brands worldwide"
              },
              {
                icon: <TrendingUp className="w-12 h-12 text-green-400" />,
                title: "Latest Trends",
                description: "Stay ahead with the newest releases and limited edition collections"
              },
              {
                icon: <Users className="w-12 h-12 text-blue-400" />,
                title: "Expert Support",
                description: "Get personalized recommendations from our sneaker experts"
              }
            ].map((feature, index) => (
              <Card key={feature.title} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 text-center transform hover:scale-105 transition-all duration-300 animate-fade-in-up" style={{ animationDelay: `${index * 200}ms` }}>
                <div className="flex justify-center mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{feature.title}</h3>
                <p className="text-gray-300 leading-relaxed">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <Card className="bg-gradient-to-r from-gray-800 to-slate-800 backdrop-blur-sm border border-orange-500/30 rounded-3xl p-12 text-center shadow-2xl transform hover:scale-105 hover:-translate-y-2 transition-all duration-500 hover:shadow-orange-500/20 hover:shadow-2xl hover:border-orange-400/50">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Stay in the Loop
            </h2>
            <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
              Be the first to know about new releases, exclusive deals, and sneaker drops
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto items-center">
              <input 
                type="email" 
                placeholder="Enter your email"
                className="flex-1 h-12 px-6 rounded-full bg-white border border-gray-300 text-gray-900 placeholder-gray-500 focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-400/20 transform hover:scale-105 hover:shadow-lg transition-all duration-300 shadow-md"
              />
              <Button className="h-12 bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white px-8 rounded-full transform hover:scale-110 hover:-translate-y-1 transition-all duration-300 shadow-lg hover:shadow-orange-500/50 hover:shadow-xl">
                Subscribe
              </Button>
            </div>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  )
}
