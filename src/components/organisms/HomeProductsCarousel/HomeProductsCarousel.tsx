import { CustomCarousel } from "@/components/cells/Carousel/Carousel"
import { ProductCard } from "../ProductCard/ProductCard"
import { listProducts } from "@/lib/data/products"
import { getRegion } from "@/lib/data/regions"
import { Product } from "@/types/product"

// Simple loading skeleton component
const CarouselLoadingSkeleton = () => (
  <div className="flex justify-center w-full">
    <div className="flex gap-4 overflow-hidden w-full max-w-6xl">
      {Array.from({ length: 6 }).map((_, index) => (
        <div key={index} className="flex-shrink-0 w-64 flex flex-col space-y-3">
          <div className="w-full h-48 bg-gray-200 rounded-lg animate-pulse"></div>
          <div className="space-y-2">
            <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
            <div className="h-4 bg-gray-200 rounded w-3/4 animate-pulse"></div>
            <div className="h-6 bg-gray-200 rounded w-1/2 animate-pulse"></div>
          </div>
        </div>
      ))}
    </div>
  </div>
)

export const HomeProductsCarousel = async ({
  locale,
  sellerProducts,
  home,
}: {
  locale: string
  sellerProducts: Product[]
  home: boolean
}) => {
  try {
    // First, get the region for the locale
    const region = await getRegion(locale)
    
    if (!region) {
      console.error(`No region found for locale: ${locale}`)
      // Fallback to seller products if available
      if (sellerProducts.length > 0) {
        return (
          <div className="flex justify-center w-full font-bold">
            <CustomCarousel
              variant="light"
              align="start"
              items={sellerProducts.map((product) => (
                <div key={product.id} className="p-2">
                  <ProductCard key={product.id} product={product} />
                </div>
              ))}
            />
          </div>
        )
      }
      // If no region and no seller products, show error
      return (
        <div className="text-center w-full py-10">
          <h3 className="uppercase text-primary heading-md">No products available</h3>
          <p className="mt-2 text-gray-600">
            Unable to load products. Please try again later.
          </p>
        </div>
      )
    }

    console.log(`Loading products for region: ${region.id} (${region.name})`)

    const {
      response: { products },
    } = await listProducts({
      regionId: region.id, // Use regionId instead of countryCode
      queryParams: {
        limit: 6,
        order: "created_at",
      },
    })

    console.log(`Found ${products.length} products from API`)

    if (!products.length && !sellerProducts.length) {
      return (
        <div className="text-center w-full py-10">
          <h3 className="uppercase text-primary heading-md">No products available</h3>
          <p className="mt-2 text-gray-600">
            No products found at the moment. Please check back later.
          </p>
        </div>
      )
    }

    // Use seller products if available, otherwise use API products
    const displayProducts = sellerProducts.length > 0 ? sellerProducts : products

    return (
      <div className="flex justify-center w-full font-bold">
        <CustomCarousel
          variant="light"
          align="start"
          items={displayProducts.map((product) => (
            <div key={product.id} className="p-2">
              <ProductCard key={product.id} product={product} />
            </div>
          ))}
        />
      </div>
    )
  } catch (error) {
    console.error("Error in HomeProductsCarousel:", error)
    
    // Fallback to seller products if available
    if (sellerProducts.length > 0) {
      return (
        <div className="flex justify-center w-full font-bold">
          <CustomCarousel
            variant="light"
            align="start"
            items={sellerProducts.map((product) => (
              <div key={product.id} className="p-2">
                <ProductCard key={product.id} product={product} />
              </div>
            ))}
          />
        </div>
      )
    }
    
    // If no products available, show error
    return (
      <div className="text-center w-full py-10">
        <h3 className="uppercase text-primary heading-md">No products available</h3>
        <p className="mt-2 text-gray-600">
          Unable to load products. Please try again later.
        </p>
      </div>
    )
  }
}
