"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { MagnifyingGlassIcon } from "@heroicons/react/24/solid"

export const Search = ({ placeholder = "Search..." }: { placeholder?: string }) => {
  const [query, setQuery] = useState("")
  const router = useRouter()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!query.trim()) return
    router.push(`/search?q=${encodeURIComponent(query)}`)
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="relative w-full max-w-full sm:max-w-sm md:max-w-md lg:max-w-2xl border border-black mx-auto"
    >
      <input
        type="text"
        className="w-full h-10 px-3 pr-12 bg-white text-black placeholder-gray-500 focus:outline-none"
        placeholder={placeholder}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button
        type="submit"
        className="absolute top-1/2 right-1 transform -translate-y-1/2 text-white px-3 py-2 bg-[#fe7f02] rounded"
      >
        <MagnifyingGlassIcon className="w-5 h-5" />
      </button>
    </form>
  )
}
