import { HomeProductsCarousel } from "@/components/organisms"
import { AlgoliaProductsCarousel } from "@/components/organisms/HomeProductsCarousel/AlgoliaProductsCarousel"
import { MeiliSearchProductsCarousel } from "@/components/organisms/HomeProductsCarousel/MeiliSearchProductsCarousel"
import { getRegion } from "@/lib/data/regions"
import { Product } from "@/types/product"

const ALGOLIA_ID = process.env.NEXT_PUBLIC_ALGOLIA_ID
const ALGOLIA_SEARCH_KEY = process.env.NEXT_PUBLIC_ALGOLIA_SEARCH_KEY
const MEILI_SEARCH_PROVIDER = process.env.NEXT_PUBLIC_SEARCH_PROVIDER

export const HomeProductSection = async ({
  heading,
  locale = process.env.NEXT_PUBLIC_DEFAULT_REGION || "pl",
  products = [],
  home = false,
  seller_handle,
}: {
  heading: string
  locale?: string
  products?: Product[]
  home?: boolean
  seller_handle?: string
}) => {
  const currency_code = (await getRegion(locale))?.currency_code || "usd"
  
  // Debug: Log the search provider and locale
  console.log("HomeProductSection - Search Provider:", MEILI_SEARCH_PROVIDER)
  console.log("HomeProductSection - Locale:", locale)
  console.log("HomeProductSection - Products count:", products.length)
  console.log("HomeProductSection - Using local provider:", MEILI_SEARCH_PROVIDER === 'local')
  
  // TEMPORARY: Force local provider for testing
  const forceLocalProvider = true
  console.log("HomeProductSection - Force local provider:", forceLocalProvider)

  return (
    <section className="py-8 w-full">
      <h2 className="mb-6 heading-lg font-bold tracking-tight uppercase text-center " >
        {heading}
      </h2>
      {forceLocalProvider || MEILI_SEARCH_PROVIDER === 'local' ? (
        <HomeProductsCarousel
          locale={locale}
          sellerProducts={products.slice(0, 6)}
          home={home}
        />
      ) : MEILI_SEARCH_PROVIDER === 'algolia' ? (
        <AlgoliaProductsCarousel
          locale={locale}
          currency_code={currency_code}
          seller_handle={seller_handle}
        />
      ) : (
        <MeiliSearchProductsCarousel
          locale={locale}
          currency_code={currency_code}
          seller_handle={seller_handle}
        />
      )}
    </section>
  )
}
