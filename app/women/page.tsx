import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WomenCollection } from "@/components/women-collection"

export const metadata = {
  title: "Women's Collection - CYBERSOFT",
  description: "Explore our elegant women's footwear collection",
}

export default function WomenPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50">
      <Header />
      <main className="pt-24">
        <WomenCollection />
      </main>
      <Footer />
    </div>
  )
}