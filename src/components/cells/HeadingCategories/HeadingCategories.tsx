"use client"
import LocalizedClientLink from "@/components/molecules/LocalizedLink/LocalizedLink"
import { cn } from "@/lib/utils"
import { HttpTypes } from "@medusajs/types"
import { useParams } from "next/navigation"
import { useState, useEffect } from "react"

export const HeadingCategories = ({
  categories,
}: {
  categories: HttpTypes.StoreProductCategory[]
}) => {
  const { category } = useParams()
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null)

  // Debug: Log categories to see the structure
  useEffect(() => {
    console.log("HeadingCategories categories:", categories)
    categories?.forEach(cat => {
      console.log(`Heading Category: ${cat.name}, Children:`, cat.category_children)
    })
  }, [categories])

  return (
    <nav className="hidden lg:flex space-x-2 items-center flex-col md:flex-row">
      {categories?.map(({ id, handle, name, category_children }) => (
        <div
          key={id}
          className="relative"
          onMouseEnter={() => {
            console.log(`Heading: Hovering over ${name}, children:`, category_children)
            setHoveredCategory(id)
          }}
          onMouseLeave={() => setHoveredCategory(null)}
        >
          <LocalizedClientLink
            href={`/categories/${handle}`}
            className={cn(
              "label-md uppercase px-2 mb-4 md:mb-0 hover:text-[#fe7f02]"
            )}
          >
            {name}
          </LocalizedClientLink>
          
          {/* Dropdown for subcategories */}
          {category_children && category_children.length > 0 && hoveredCategory === id && (
            <div className="absolute top-full left-0 bg-white shadow-lg border border-gray-200 rounded-md py-2 min-w-[200px] z-50">
              {category_children.map((child) => (
                <LocalizedClientLink
                  key={child.id}
                  href={`/categories/${child.handle}`}
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-[#fe7f02]"
                >
                  {child.name}
                </LocalizedClientLink>
              ))}
            </div>
          )}
        </div>
      ))}
    </nav>
  )
}
