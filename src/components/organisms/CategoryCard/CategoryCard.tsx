import LocalizedClientLink from "@/components/molecules/LocalizedLink/LocalizedLink"
import Image from "next/image"

export function CategoryCard({
  category,
}: {
  category: { 
    id: string; 
    name: string; 
    handle: string;
    category_children?: Array<{ id: string; name: string; handle: string }>;
  }
}) {
  return (
    <div className="relative flex flex-col border rounded-sm bg-component transition-all w-full max-w-[233px] aspect-square hover:shadow-md">
      {/* Main category image and link */}
      <LocalizedClientLink
        href={`/categories/${category.handle}`}
        className="flex flex-col items-center flex-1 px-3 pt-3"
      >
        <div className="flex relative aspect-square overflow-hidden w-full max-w-[180px]">
          <Image
            src={`/images/categories/${category.handle}.png`}
            alt={category.name}
            fill
            className="object-contain rounded-full"
          />
        </div>
      </LocalizedClientLink>
      
      {/* Category title at the bottom */}
      <div className="p-3 pt-2">
        <h3 className="text-center label-lg text-primary font-semibold">
          {category.name}
        </h3>
      </div>
    </div>
  )
}
