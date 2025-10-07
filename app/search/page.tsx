import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { SearchResults } from "@/components/search-results"

interface SearchPageProps {
  searchParams: {
    q?: string
    sort?: string
  }
}

export default function SearchPage({ searchParams }: SearchPageProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <SearchResults query={searchParams.q} sortBy={searchParams.sort} />
      </main>
      <Footer />
    </div>
  )
}
