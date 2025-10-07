import { Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"

interface SearchProductGridProps {
  sortBy: string
  searchQuery: string
}

// Mock product data - in real app this would come from API
const allProducts = [
  {
    id: 1,
    name: "Adidas Prophere",
    price: 85,
    image: "/black-adidas-prophere-sneaker.jpg",
    isFavorite: true,
  },
  {
    id: 2,
    name: "Adidas Prophere",
    price: 95,
    image: "/black-adidas-prophere-sneaker.jpg",
    isFavorite: false,
  },
  {
    id: 3,
    name: "Adidas Prophere",
    price: 75,
    image: "/black-adidas-prophere-sneaker.jpg",
    isFavorite: false,
  },
  {
    id: 4,
    name: "Nike Air Max",
    price: 120,
    image: "/black-adidas-prophere-sneaker.jpg",
    isFavorite: true,
  },
  {
    id: 5,
    name: "Nike Air Force",
    price: 110,
    image: "/black-adidas-prophere-sneaker.jpg",
    isFavorite: true,
  },
  {
    id: 6,
    name: "Adidas Ultraboost",
    price: 180,
    image: "/black-adidas-prophere-sneaker.jpg",
    isFavorite: false,
  },
]

export function SearchProductGrid({ sortBy, searchQuery }: SearchProductGridProps) {
  // Filter products based on search query
  const filteredProducts = allProducts.filter((product) =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  // Sort products based on sort option
  switch (sortBy) {
    case "price-asc":
      filteredProducts.sort((a, b) => a.price - b.price)
      break
    case "price-desc":
      filteredProducts.sort((a, b) => b.price - a.price)
      break
    case "name-asc":
      filteredProducts.sort((a, b) => a.name.localeCompare(b.name))
      break
    case "name-desc":
      filteredProducts.sort((a, b) => b.name.localeCompare(a.name))
      break
    default:
      // Keep original order
      break
  }

  if (filteredProducts.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">No products found matching your search.</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {filteredProducts.map((product) => (
        <Card key={product.id} className="bg-white shadow-sm hover:shadow-md transition-shadow">
          <CardContent className="p-4">
            <div className="relative mb-4">
              <Link href={`/product/${product.id}`}>
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-48 object-contain cursor-pointer hover:scale-105 transition-transform"
                />
              </Link>
              <Button variant="ghost" size="sm" className="absolute top-2 right-2 p-1 h-auto">
                <Heart className={`w-5 h-5 ${product.isFavorite ? "fill-red-500 text-red-500" : "text-gray-400"}`} />
              </Button>
            </div>

            <Link href={`/product/${product.id}`}>
              <h3 className="font-medium text-center mb-2 hover:text-purple-600 cursor-pointer">{product.name}</h3>
            </Link>

            <div className="flex items-center justify-between">
              <Button className="bg-orange-400 hover:bg-orange-500 text-white px-4 py-2 rounded">Buy now</Button>
              <span className="font-bold text-lg">{product.price}$</span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
