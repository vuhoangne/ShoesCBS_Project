import { Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

const relatedProducts = [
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
    price: 85,
    image: "/black-adidas-prophere-sneaker.jpg",
    isFavorite: false,
  },
  {
    id: 3,
    name: "Adidas Prophere",
    price: 85,
    image: "/black-adidas-prophere-sneaker.jpg",
    isFavorite: false,
  },
  {
    id: 4,
    name: "Adidas Prophere",
    price: 85,
    image: "/black-adidas-prophere-sneaker.jpg",
    isFavorite: true,
  },
  {
    id: 5,
    name: "Adidas Prophere",
    price: 85,
    image: "/black-adidas-prophere-sneaker.jpg",
    isFavorite: true,
  },
  {
    id: 6,
    name: "Adidas Prophere",
    price: 85,
    image: "/black-adidas-prophere-sneaker.jpg",
    isFavorite: true,
  },
]

export function RelatedProducts() {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold">- Realate Product -</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {relatedProducts.map((product) => (
          <Card key={product.id} className="bg-white shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <div className="relative mb-4">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-48 object-contain"
                />
                <Button variant="ghost" size="sm" className="absolute top-2 right-2 p-1 h-auto">
                  <Heart className={`w-5 h-5 ${product.isFavorite ? "fill-red-500 text-red-500" : "text-gray-400"}`} />
                </Button>
              </div>

              <h3 className="font-medium text-center mb-2">{product.name}</h3>

              <div className="flex items-center justify-between">
                <Button className="bg-orange-400 hover:bg-orange-500 text-white px-4 py-2 rounded">Buy now</Button>
                <span className="font-bold text-lg">{product.price}$</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
