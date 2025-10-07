import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { SportCollection } from "@/components/sport-collection"

export const metadata = {
  title: "Sport Collection - CYBERSOFT",
  description: "High-performance athletic footwear",
}

export default function SportPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50">
      <Header />
      <main className="pt-24">
        <SportCollection />
      </main>
      <Footer />
    </div>
  )
}