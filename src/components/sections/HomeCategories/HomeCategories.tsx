import LocalizedClientLink from "@/components/molecules/LocalizedLink/LocalizedLink"
import { ArrowRightIcon } from "@/icons"
import { CategoryCard } from "@/components/organisms"
import { listCategories } from "@/lib/data/categories"
import { listProducts } from "@/lib/data/products"
import { getRegion } from "@/lib/data/regions"
import Image from "next/image"
import { convertToLocale } from "@/lib/helpers/money"

// Helper function to get region price (copied from ProductCard)
const getRegionPrice = (product: any, currency_code: string) => {
  const variant = product.variants?.[0]

  if (!variant) return { calculated_price: null, original_price: null }

  const price = variant.calculated_price
    ? {
        calculated_price: convertToLocale({
          amount: variant.calculated_price.calculated_amount,
          currency_code: variant.calculated_price.currency_code,
        }),
        original_price: convertToLocale({
          amount: variant.calculated_price.original_amount,
          currency_code: variant.calculated_price.currency_code,
        }),
      }
    : {
        calculated_price: variant?.prices?.find(
          (price: any) => price.currency_code === currency_code
        )?.amount
          ? convertToLocale({
              amount: variant?.prices?.find(
                (price: any) => price.currency_code === currency_code
              )?.amount,
              currency_code,
            })
          : null,
        original_price: variant?.prices?.find(
          (price: any) => price.currency_code === currency_code
        )?.original_amount
          ? convertToLocale({
              amount: variant.prices.find(
                (price: any) => price.currency_code === currency_code
              )?.original_amount,
              currency_code,
            })
          : null,
      }

  return price
}

export const HomeCategories = async ({
  heading,
  locale = "us",
}: {
  heading: string
  locale?: string
}) => {
  const { parentCategories } = await listCategories()
  if (!parentCategories || parentCategories.length === 0) {
    return null
  }

  const currency_code = (await getRegion(locale))?.currency_code || "usd"

  const categoryProducts = await Promise.all(
    parentCategories.map(async (category) => {
      try {
        const {
          response: { products },
        } = await listProducts({
          countryCode: locale,
          category_id: category.id,
          queryParams: {
            limit: 3,
            order: "created_at",
          },
        })
        return { category, products }
      } catch (error) {
        console.error(
          `Error fetching products for category ${category.name}:`,
          error
        )
        return { category, products: [] }
      }
    })
  )

  return (
    <section className="w-full bg-white py-10">
      <div className="max-w-[1440px] mx-auto px-4">
        <h2 className="heading-lg text-primary mb-12 text-center uppercase">
          {heading}
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="bg-[#feca98] rounded-lg p-4 flex flex-col justify-between lg:row-span-2">
            <div>
              <h3 className="text-xl font-bold text-black mb-4">
                {parentCategories[0].name}
              </h3>
              <LocalizedClientLink
                href={`/categories/${parentCategories[0].handle}`}
                className="bg-[#fe7f02] text-white px-4 py-1 rounded-full text-sm font-semibold inline-flex items-center gap-1 mb-4"
              >
                Go
                <ArrowRightIcon className="w-4 h-4" />
              </LocalizedClientLink>
              <div className="grid grid-cols-2 gap-2">
                {categoryProducts[0]?.products.length > 0
                  ? categoryProducts[0].products.map((product) => {
                      const price = getRegionPrice(product, currency_code)
                      return (
                        <div
                          key={product.id}
                          className="aspect-square overflow-hidden rounded bg-white"
                        >
                          <LocalizedClientLink
                            href={`/products/${product.handle}`}
                            className="relative flex flex-col items-center border rounded-sm bg-component transition-all w-full h-full"
                          >
                            <div className="flex relative aspect-square overflow-hidden w-full">
                              {product.thumbnail ? (
                                <Image
                                  src={decodeURIComponent(product.thumbnail)}
                                  alt={product.title}
                                  fill
                                  className="object-cover rounded-sm"
                                />
                              ) : (
                                <Image
                                  src="/images/placeholder.svg"
                                  alt="Product placeholder"
                                  fill
                                  className="object-contain rounded-sm"
                                />
                              )}
                            </div>
                            <div className="p-2 w-full">
                              <h3 className="w-full text-center text-sm font-semibold text-primary truncate">
                                {product.title}
                              </h3>
                              {price.calculated_price && (
                                <p className="w-full text-center text-xs font-bold text-black mt-1">
                                  {price.calculated_price}
                                </p>
                              )}
                            </div>
                          </LocalizedClientLink>
                        </div>
                      )
                    })
                  : [...Array(6)].map((_, index) => (
                      <div
                        key={index}
                        className="aspect-square overflow-hidden rounded bg-white"
                      >
                        <div className="w-full h-full">
                          <CategoryCard category={parentCategories[0]} />
                        </div>
                      </div>
                    ))}
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 col-span-2">
            {categoryProducts.slice(1).map(({ category, products }) => (
              <div
                key={category.id || category.handle}
                className="bg-blue-300 p-4 py-4 shadow-sm hover:shadow-md transition-shadow"
              >
                <h4 className="text-xl font-semibold text-gray-800 mb-3">
                  {category.name}
                </h4>
                <div className="flex gap-3">
                  {products.length > 0
                    ? products.map((product) => {
                        const price = getRegionPrice(product, currency_code)
                        return (
                          <div
                            key={product.id}
                            className="w-full sm:w-1/2 md:w-1/3 aspect-[3/4] overflow-hidden rounded bg-white shadow-sm"
                          >
                            <LocalizedClientLink
                              href={`/products/${product.handle}`}
                              className="relative flex flex-col items-center border rounded-sm bg-component transition-all w-full h-full"
                            >
                              <div className="relative w-full h-[220px] overflow-hidden">
                                {product.thumbnail ? (
                                  <Image
                                    src={decodeURIComponent(product.thumbnail)}
                                    alt={product.title}
                                    fill
                                    className="object-contain rounded-sm"
                                  />
                                ) : (
                                  <Image
                                    src="/images/placeholder.svg"
                                    alt="Product placeholder"
                                    fill
                                    className="object-contain rounded-sm"
                                  />
                                )}
                              </div>
                              <div className="p-4 w-full flex-1 flex flex-col justify-between">
                                <h3 className="w-full text-center text-base font-semibold text-primary truncate">
                                  {product.title}
                                </h3>
                                {price.calculated_price && (
                                  <p className="w-full text-center text-sm font-bold text-black mt-2">
                                    {price.calculated_price}
                                  </p>
                                )}
                              </div>
                            </LocalizedClientLink>
                          </div>
                        )
                      })
                    : [...Array(3)].map((_, i) => (
                        <div
                          key={i}
                          className="w-1/3 aspect-square overflow-hidden bg-gray-100 rounded"
                        >
                          <div className="w-full aspect-square bg-white rounded overflow-hidden">
                            <CategoryCard category={category} />
                          </div>
                        </div>
                      ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}