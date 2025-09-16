import Image from "next/image"
import LocalizedClientLink from "@/components/molecules/LocalizedLink/LocalizedLink"
import { ProductCard } from "@/components/organisms"
import { Button } from "@/components/atoms"
import { listProducts } from "@/lib/data/products"
import { getRegion } from "@/lib/data/regions"
import { Suspense } from "react"

// Loading skeleton for the products
const ProductsLoadingSkeleton = () => (
  <div className="w-full flex flex-wrap justify-center gap-4 mt-12 items-center">
    {Array.from({ length: 24 }).map((_, index) => (
      <div key={index} className="flex flex-col space-y-3 w-64">
        <div className="w-full h-48 bg-gray-200 rounded-lg animate-pulse"></div>
        <div className="space-y-2">
          <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
          <div className="h-4 bg-gray-200 rounded w-3/4 animate-pulse"></div>
          <div className="h-6 bg-gray-200 rounded w-1/2 animate-pulse"></div>
        </div>
      </div>
    ))}
  </div>
)

// Main content component wrapped in Suspense
const ShopByStyleContent = async ({ locale = "us" }: { locale?: string }) => {
  // Fetch products for "PICKS FOR YOU" section
  const { response: { products } } = await listProducts({
    countryCode: locale,
    queryParams: {
      limit: 24,
      order: "created_at",
    },
  })

  const currency_code = (await getRegion(locale))?.currency_code || "usd"
  
  return (
    <div className="mx-auto max-w-[1440px] px-4 py-8"> 
      <div className="flex items-center justify-center max-width-[1450px] width-full flex-col">
        <h1 className="heading-lg text-primary text-center uppercase">picks for you</h1>
        <div className="w-full flex flex-wrap justify-center gap-4 mt-12 items-center">
          {products.slice(0, 24).map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              currency_code={currency_code}
            />
          ))}
        </div>
        <div className="mt-8">
          <LocalizedClientLink href="/categories">
            <Button className="bg-[#fe7f02] text-black hover:bg-orange-600 px-6 py-3 rounded-lg font-semibold">
              Show More
            </Button>
          </LocalizedClientLink>
        </div>
      </div>
    </div>
  )
}

export async function ShopByStyleSection({ locale = "us" }: { locale?: string }) {
  return (
    <Suspense fallback={<ProductsLoadingSkeleton />}>
      <ShopByStyleContent locale={locale} />
    </Suspense>
  )
}
