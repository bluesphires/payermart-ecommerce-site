"use client"
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@/components/molecules/LocalizedLink/LocalizedLink"
import { cn } from "@/lib/utils"
import { useParams } from "next/navigation"
import { CollapseIcon } from "@/icons"
import { useState, useEffect, useRef } from "react"

// Component for rendering nested subcategories
const NestedSubcategories = ({
  subcategories,
  onClose,
  level = 0,
  onHoverChange,
}: {
  subcategories: HttpTypes.StoreProductCategory[]
  onClose?: (state: boolean) => void
  level?: number
  onHoverChange?: (isHovered: boolean) => void
}) => {
  const [hoveredSubcategory, setHoveredSubcategory] = useState<string | null>(null)
  const maxLevel = 3 // Maximum nesting level to prevent infinite recursion

  if (level >= maxLevel || !subcategories || subcategories.length === 0) {
    return null
  }

  const handleMouseEnter = (subcategoryId: string) => {
    setHoveredSubcategory(subcategoryId)
    onHoverChange?.(true)
  }

  const handleMouseLeave = () => {
    setHoveredSubcategory(null)
    onHoverChange?.(false)
  }

  return (
    <div 
      className="absolute top-0 left-full bg-white shadow-xl border border-gray-200 py-2 min-w-[220px] z-50 rounded-md"
      style={{
        boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
      }}
      onMouseEnter={() => onHoverChange?.(true)}
      onMouseLeave={handleMouseLeave}
    >
      {subcategories.map((subcategory) => (
        <div
          key={subcategory.id}
          className="relative group"
          onMouseEnter={() => handleMouseEnter(subcategory.id)}
        >
          <LocalizedClientLink
            href={`/categories/${subcategory.handle}`}
            onClick={() => (onClose ? onClose(false) : null)}
            className="block px-4 py-3 text-xl text-gray-900 hover:bg-[#fe7f02] hover:text-white transition-colors duration-200 flex items-center justify-around"
          >
            <span className="truncate">{subcategory.name}</span>
            {subcategory.category_children && subcategory.category_children.length > 0 && (
              <CollapseIcon 
                size={16} 
                className={cn(
                  "text-gray-400 transition-all duration-200",
                  hoveredSubcategory === subcategory.id ? "rotate-90" : "-rotate-90"
                )} 
              />
            )}
          </LocalizedClientLink>
          
          {/* Recursively render nested subcategories - ONLY when hovering over this specific subcategory */}
          {subcategory.category_children && 
           subcategory.category_children.length > 0 && 
           hoveredSubcategory === subcategory.id && (
            <NestedSubcategories
              subcategories={subcategory.category_children}
              onClose={onClose}
              level={level + 1}
              onHoverChange={onHoverChange}
            />
          )}
        </div>
      ))}
    </div>
  )
}

export const CategoryNavbar = ({
  categories,
  onClose,
}: {
  categories: HttpTypes.StoreProductCategory[]
  onClose?: (state: boolean) => void
}) => {
  const { category } = useParams()
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null)
  const [hoveredSubcategory, setHoveredSubcategory] = useState<string | null>(null)
  const [isHoveringDropdown, setIsHoveringDropdown] = useState(false)
  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  // Debug: Log categories to see the structure
  useEffect(() => {
    console.log("CategoryNavbar categories:", categories)
    categories?.forEach(cat => {
      console.log(`Category: ${cat.name}, Children:`, cat.category_children)
    })
  }, [categories])

  const handleMouseEnter = (categoryId: string) => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current)
    }
    setHoveredCategory(categoryId)
  }

  const handleMouseLeave = () => {
    if (!isHoveringDropdown) {
      hoverTimeoutRef.current = setTimeout(() => {
        setHoveredCategory(null)
        setHoveredSubcategory(null)
      }, 100) // Reduced delay for better responsiveness
    }
  }

  const handleDropdownHover = (isHovered: boolean) => {
    setIsHoveringDropdown(isHovered)
    if (!isHovered) {
      // When leaving the dropdown, close after a short delay
      hoverTimeoutRef.current = setTimeout(() => {
        setHoveredCategory(null)
        setHoveredSubcategory(null)
        setIsHoveringDropdown(false)
      }, 100)
    }
  }

  const handleSubcategoryHover = (subcategoryId: string | null) => {
    setHoveredSubcategory(subcategoryId)
  }

  return (
    <nav className="flex max-w-[1440px] w-full h-full justify-center flex-wrap items-center gap-8 ">
      <LocalizedClientLink
        href="/categories"
        onClick={() => (onClose ? onClose(false) : null)}
        className={cn(
          "label-md uppercase text-black px-4 my-3 md:my-0  hover:text-[#fe7f02] transition-colors duration-200"
        )}
      >
        All Categories
      </LocalizedClientLink>
      {categories?.map(({ id, handle, name, category_children }) => (
        <div
          key={id}
          className="relative "
          onMouseEnter={() => {
            console.log(`Hovering over ${name}, children:`, category_children)
            handleMouseEnter(id)
          }}
          onMouseLeave={handleMouseLeave}
        >
          <LocalizedClientLink
            href={`/categories/${handle}`}
            onClick={() => (onClose ? onClose(false) : null)}
            className={cn(
              "label-md uppercase px-4 my-3 md:my-0 flex text-black items-center justify-between hover:text-[#fe7f02] transition-colors duration-200",
              handle === category && "md:border-b md:border-primary"
            )}
          >
            {name}
            {category_children && category_children.length > 0 && (
              <CollapseIcon size={18} className="-rotate-90 block md:hidden" />
            )}
          </LocalizedClientLink>
          
          {/* Dropdown for subcategories - ONLY when hovering over main category */}
          {category_children && category_children.length > 0 && hoveredCategory === id && (
            <div 
              className="absolute top-full left-0 bg-white shadow-xl border border-gray-200 py-2 min-w-[220px] z-50 rounded-md"
              style={{
                boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
              }}
              onMouseEnter={() => handleDropdownHover(true)}
              onMouseLeave={() => handleDropdownHover(false)}
            >
              {category_children.map((child) => (
                <div
                  key={child.id}
                  className="relative group"
                  onMouseEnter={() => handleSubcategoryHover(child.id)}
                  onMouseLeave={() => handleSubcategoryHover(null)}
                >
                  <LocalizedClientLink
                    href={`/categories/${child.handle}`}
                    onClick={() => (onClose ? onClose(false) : null)}
                    className="block px-4 py-3 text-xl text-gray-900 hover:bg-[#fe7f02] hover:text-white transition-colors duration-200 flex items-center justify-between"
                  >
                    <span className="truncate">{child.name}</span>
                    {child.category_children && child.category_children.length > 0 && (
                      <CollapseIcon 
                        size={16} 
                        className={cn(
                          "text-gray-400 transition-all duration-200",
                          hoveredSubcategory === child.id ? "rotate-90" : "-rotate-90"
                        )} 
                      />
                    )}
                  </LocalizedClientLink>
                  
                  {/* Render nested subcategories - ONLY when hovering over this specific child */}
                  {child.category_children && 
                   child.category_children.length > 0 && 
                   hoveredSubcategory === child.id && (
                    <NestedSubcategories
                      subcategories={child.category_children}
                      onClose={onClose}
                      onHoverChange={handleDropdownHover}
                    />
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </nav>
  )
}
