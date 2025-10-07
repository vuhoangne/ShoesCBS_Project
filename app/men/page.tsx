import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { MenCollection } from "@/components/men-collection"

export const metadata = {
  title: "Men's Collection - CYBERSOFT",
  description: "Discover our premium men's footwear collection",
}

export default function MenPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <Header />
      <main className="pt-24">
        <MenCollection />
      </main>
      <Footer />
    </div>
  )
}