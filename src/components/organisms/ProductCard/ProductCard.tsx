"use client"

import Image from "next/image"
import { Button } from "@/components/atoms"
import { HttpTypes } from "@medusajs/types"
import { BaseHit, Hit } from "instantsearch.js"
import clsx from "clsx"
import LocalizedClientLink from "@/components/molecules/LocalizedLink/LocalizedLink"
import { convertToLocale } from "@/lib/helpers/money"

const getRegionPrice = (product: any, currency_code: string) => {
  const variant = product.variants?.find((variant: any) => {
    return variant.prices
      ? variant.prices?.some(
          (price: any) => price.currency_code === currency_code
        )
      : variant.calculated_price
  })

  const price = variant?.calculated_price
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

export const ProductCard = ({
  product,
  currency_code,
}: {
  product: Hit<HttpTypes.StoreProduct> | Partial<Hit<BaseHit>>
  currency_code?: string
}) => {
  // Check if product has basic required data
  if (!product || !product.handle || !product.title) {
    return (
      <div className="relative group border border-orange-500 bg-white rounded-sm flex flex-col justify-between p-1.5 w-full min-w-[160px] max-w-[180px]">
        <div className="relative w-full bg-gray-200 aspect-square animate-pulse">
          <div className="w-full h-full flex items-center justify-center">
            <div className="text-gray-400 text-sm">Loading...</div>
          </div>
        </div>
        <div className="p-1.5">
          <div className="h-4 bg-gray-200 rounded animate-pulse mb-2"></div>
          <div className="h-3 bg-gray-200 rounded animate-pulse w-1/2"></div>
        </div>
      </div>
    )
  }

  const price = getRegionPrice(product, currency_code || "usd")

  // Don't return null if no price, just show the product without price
  // This prevents "no results" from showing before data loads

  return (
    <div
      className={clsx(
        "relative group border border-orange-500 bg-white rounded-sm flex flex-col justify-between p-1.5 w-full min-w-[160px] max-w-[180px]"
      )}
    >
      {/* Product image at the top */}
      <div className="relative w-full bg-primary aspect-square">
        <LocalizedClientLink href={`/products/${product.handle}`}>
          <div className="overflow-hidden rounded-sm w-full h-full flex justify-center items-center">
            {product.thumbnail ? (
              <Image
                src={decodeURIComponent(product.thumbnail)}
                alt={product.title}
                width={300}
                height={300}
                className="object-cover aspect-square w-full h-full object-center transition-all duration-300 rounded-xs lg:group-hover:-mt-6"
                priority
              />
            ) : (
              <Image
                src="/images/placeholder.svg"
                alt="Product placeholder"
                width={100}
                height={100}
              />
            )}
          </div>
        </LocalizedClientLink>
        <LocalizedClientLink href={`/products/${product.handle}`}>
          <Button className="absolute rounded-sm bg-action text-action-on-primary h-auto hidden w-full uppercase bottom-1 z-10 lg:h-[36px] lg:group-hover:block lg:h-[36px] lg:group-hover:block lg:group-hover:bg-[#fe7f02] lg:group-hover:text-black text-xs">
            See More
          </Button>
        </LocalizedClientLink>
      </div>

      {/* Product title and price at the bottom */}
      <LocalizedClientLink href={`/products/${product.handle}`}>
        <div className="p-1.5">
          <div className="w-full">
            <h2 className="text-sm !font-[800] font-sans truncate leading-tight text-center mb-1">
              {product.title}
            </h2>
            <div className="flex items-center justify-center gap-2">
              {price.calculated_price ? (
                <p className="text-sm !font-[800] font-sans text-black">
                  {price.calculated_price}
                </p>
              ) : (
                <p className="text-sm !font-[800] font-sans text-gray-400">
                  Price loading...
                </p>
              )}
              {price.original_price &&
                price.calculated_price &&
                price.calculated_price !== price.original_price && (
                  <p className="text-sm font-[800] text-gray-500 line-through">
                    {price.original_price}
                  </p>
                )}
            </div>
          </div>
        </div>
      </LocalizedClientLink>
    </div>
  )
}
