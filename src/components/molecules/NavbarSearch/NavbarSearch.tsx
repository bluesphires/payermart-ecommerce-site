"use client"

import { SearchIcon } from "@/icons"
import { useSearchParams, useRouter } from "next/navigation"
import { useState } from "react"

export const NavbarSearch = () => {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [search, setSearch] = useState(searchParams.get("query") || "")

  const submitHandler = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const queryParam = search.trim()
      ? `?query=${encodeURIComponent(search.trim())}`
      : ""

    router.push(`/categories${queryParam}`)
  }

  return (
    <form
      className="flex items-center w-full max-w-md md:max-w-lg lg:max-w-xl"
      onSubmit={submitHandler}
    >
      <div className="relative w-full">
        <input
          type="text"
          placeholder="Search product"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full h-10 pr-10 pl-4 rounded border border-black text-black placeholder:text-gray-600 focus:outline-none"
        />
        <button
          type="submit"
          className="absolute right-0 top-0 h-full px-4 rounded-r bg-orange-500 flex items-center justify-center"
        >
          <SearchIcon className="text-white w-5 h-5" />
        </button>
      </div>
    </form>
  )
}
