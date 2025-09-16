"use client"

import { CategoryCard } from "@/components/organisms"
import { CustomCarousel } from "@/components/cells/Carousel/Carousel"

export const CategoriesCarousel = ({ categories }: { categories: any[] }) => {
  return (
    <CustomCarousel
      variant="light"
      items={categories.map((category) => (
        <div key={category.id} className="p-2">
          <CategoryCard category={category} />
        </div>
      ))}
      align="start"
    />
  )
} 