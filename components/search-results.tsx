"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { SearchProductGrid } from "@/components/search-product-grid" // Import SearchProductGrid

interface SearchResultsProps {
  query?: string
  sortBy?: string
}

export function SearchResults({ query = "", sortBy = "default" }: SearchResultsProps) {
  const [searchQuery, setSearchQuery] = useState(query)
  const [sortOption, setSortOption] = useState(sortBy)

  const handleSearch = () => {
    // In a real app, this would trigger a search API call
    console.log("Searching for:", searchQuery)
  }

  const handleSortChange = (value: string) => {
    setSortOption(value)
    // In a real app, this would re-fetch results with new sort order
    console.log("Sorting by:", value)
  }

  return (
    <div className="space-y-6">
      {/* Search Section */}
      <div className="bg-white rounded-lg p-6 shadow-sm">
        <h2 className="text-xl font-semibold mb-4">Search</h2>
        <div className="flex gap-4">
          <div className="flex-1">
            <Input
              placeholder="product name ..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full"
            />
          </div>
          <Button onClick={handleSearch} className="bg-purple-600 hover:bg-purple-700 text-white px-8">
            SEARCH
          </Button>
        </div>
      </div>

      {/* Search Results Section */}
      <div className="bg-white rounded-lg shadow-sm">
        <div className="bg-purple-600 text-white px-6 py-3 rounded-t-lg">
          <h2 className="font-bold">Search result</h2>
        </div>

        <div className="p-6">
          {/* Price Filter */}
          <div className="mb-6">
            <div className="flex items-center gap-4">
              <span className="font-medium">Price</span>
              <Select value={sortOption} onValueChange={handleSortChange}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Select sort order" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="default">Default</SelectItem>
                  <SelectItem value="price-asc">Price: Low to High</SelectItem>
                  <SelectItem value="price-desc">Price: High to Low</SelectItem>
                  <SelectItem value="name-asc">Name: A to Z</SelectItem>
                  <SelectItem value="name-desc">Name: Z to A</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Search Results Grid */}
          <SearchProductGrid sortBy={sortOption} searchQuery={searchQuery} />
        </div>
      </div>
    </div>
  )
}
