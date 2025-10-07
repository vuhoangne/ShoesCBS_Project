import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { KidCollection } from "@/components/kid-collection"

export const metadata = {
  title: "Kids Collection - CYBERSOFT",
  description: "Fun and comfortable shoes for kids",
}

export default function KidPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-orange-50">
      <Header />
      <main className="pt-24">
        <KidCollection />
      </main>
      <Footer />
    </div>
  )
}