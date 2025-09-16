"use client"

import { Button } from "@/components/atoms"
import { HttpTypes } from "@medusajs/types"
import { ProductVariants } from "@/components/molecules"
import useGetAllSearchParams from "@/hooks/useGetAllSearchParams"
import { getProductPrice } from "@/lib/helpers/get-product-price"
import { useState, useEffect } from "react"
import { addToCart } from "@/lib/data/cart"
import { Chat } from "@/components/organisms/Chat/Chat"
import { SellerProps } from "@/types/seller"
import { WishlistButton } from "../WishlistButton/WishlistButton"
import { Wishlist } from "@/types/wishlist"

const optionsAsKeymap = (
  variantOptions: HttpTypes.StoreProductVariant["options"]
) => {
  return variantOptions?.reduce(
    (
      acc: Record<string, string>,
      varopt: HttpTypes.StoreProductOptionValue
    ) => {
      acc[varopt.option?.title.toLowerCase() || ""] = varopt.value

      return acc
    },
    {}
  )
}

export const ProductDetailsHeader = ({
  product,
  locale,
  user,
  wishlist,
}: {
  product: HttpTypes.StoreProduct & { seller?: SellerProps }
  locale: string
  user: HttpTypes.StoreCustomer | null
  wishlist?: Wishlist[]
}) => {
  const [isAdding, setIsAdding] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const { allSearchParams } = useGetAllSearchParams()

  // Proper mobile detection using useEffect
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768)
    }
    
    // Check on mount
    checkMobile()
    
    // Check on resize
    window.addEventListener('resize', checkMobile)
    
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  // set default variant
  const selectedVariant = {
    ...optionsAsKeymap(product?.variants?.[0].options ?? null),
    ...allSearchParams,
  }

  console.log("Initial selectedVariant:", selectedVariant)
  console.log("All search params:", allSearchParams)

  // get selected variant id - simplified logic for mobile compatibility
  let variantId = ""
  
  if (product.variants && product.variants.length > 0) {
    // First try to find a variant that matches the selected options
    const matchingVariant = product.variants.find(({ options }: { options: any }) => {
      if (!options || options.length === 0) return false
      
      return options.every((option: any) => {
        const optionTitle = option.option?.title?.toLowerCase()
        const optionValue = option.value
        const selectedValue = selectedVariant[optionTitle]
        
        console.log(`Checking option: ${optionTitle} = ${optionValue}, selected: ${selectedValue}`)
        
        return selectedValue && selectedValue.includes(optionValue)
      })
    })
    
    if (matchingVariant) {
      variantId = matchingVariant.id
      console.log("Found matching variant:", matchingVariant.id)
    } else {
      // Fallback to first variant if no match found
      variantId = product.variants[0].id
      console.log("No matching variant found, using first variant:", variantId)
    }
  }

  console.log("Final variant ID:", variantId)

  // get variant price
  const { variantPrice } = getProductPrice({
    product,
    variantId,
  })

  // add the selected variant to the cart
  const handleAddToCart = async () => {
    console.log("Add to cart clicked")
    console.log("Variant ID:", variantId)
    console.log("Selected variant:", selectedVariant)
    console.log("All search params:", allSearchParams)
    console.log("Locale:", locale)
    
    if (!variantId) {
      console.error("No variant ID found")
      return null
    }

    try {
      setIsAdding(true)
      console.log("Starting add to cart process...")
      
      // Convert locale to country code (e.g., 'gb' -> 'gb', 'pl' -> 'pl')
      const countryCode = locale || 'gb'
      console.log("Using country code:", countryCode)
      
      // Test region lookup
      try {
        const { getRegion } = await import('@/lib/data/regions')
        const region = await getRegion(countryCode)
        console.log("Region lookup result:", region)
        if (!region) {
          console.error("No region found for country code:", countryCode)
          // Try fallback
          const fallbackRegion = await getRegion('gb')
          console.log("Fallback region (gb):", fallbackRegion)
        }
      } catch (regionError) {
        console.error("Error looking up region:", regionError)
      }
      
      await addToCart({
        variantId,
        quantity: 1,
        countryCode: countryCode,
      })
      
      console.log("Add to cart completed successfully")
      // You can add a success notification here
    } catch (error) {
      console.error("Error adding to cart:", error)
      // You can add an error notification here
    } finally {
      setIsAdding(false)
      console.log("Add to cart process completed")
    }
  }

  const handleButtonClick = (e: React.MouseEvent) => {
    console.log("Button clicked!", {
      event: e,
      target: e.target,
      currentTarget: e.currentTarget,
      buttonDisabled: finalButtonDisabledSimplified,
      variantId
    })
    
    if (!finalButtonDisabledSimplified) {
      handleAddToCart()
    } else {
      console.log("Button is disabled, not proceeding with add to cart")
    }
  }

  const variantStock =
    product.variants?.find(({ id }) => id === variantId)?.inventory_quantity ||
    0

  const variantHasPrice = product.variants?.find(({ id }) => id === variantId)
    ?.calculated_price
    ? true
    : false

  // Ensure button is enabled on mobile if we have a variant
  const isButtonDisabled = isAdding || !variantId || (!variantStock && !variantHasPrice)
  
  // Mobile fallback: if we have any variant, enable the button
  const finalButtonDisabled = isMobile ? (isAdding || !variantId) : isButtonDisabled
  
  // Simplified logic: if we have any variant, enable the button (mobile-friendly)
  const finalButtonDisabledSimplified = isAdding || !variantId
  
  console.log("Button state:", {
    isAdding,
    variantId,
    variantStock,
    variantHasPrice,
    isButtonDisabled,
    isMobile,
    finalButtonDisabled,
    finalButtonDisabledSimplified
  })

  return (
    <div className="border rounded-sm p-5">
      <div className="flex justify-between">
        <div>
          <h2 className="label-md text-secondary">
            {/* {product?.brand || "No brand"} */}
          </h2>
          <h1 className="heading-lg text-primary">{product.title}</h1>
          <div className="mt-2 flex gap-2 items-center">
            <span className="heading-md text-primary">
              {variantPrice?.calculated_price}
            </span>
            {variantPrice?.calculated_price_number !==
              variantPrice?.original_price_number && (
              <span className="label-md text-secondary line-through">
                {variantPrice?.original_price}
              </span>
            )}
          </div>
        </div>
        <div>
          {/* Add to Wishlist */}
          <WishlistButton
            productId={product.id}
            wishlist={wishlist}
            user={user}
          />
        </div>
      </div>
      {/* Product Variants */}
      <ProductVariants product={product} selectedVariant={selectedVariant} />
      
      {/* Add to Cart */}
      <button
        onClick={handleButtonClick}
        onTouchStart={(e) => {
          e.preventDefault()
          e.stopPropagation()
          console.log("Touch start detected on mobile")
          console.log("Button state:", { finalButtonDisabledSimplified, variantId, isAdding })
          
          // On mobile, trigger the add to cart immediately on touch
          if (!finalButtonDisabledSimplified && variantId && !isAdding) {
            console.log("Triggering add to cart from touch event")
            handleAddToCart()
          } else {
            console.log("Touch event blocked:", { 
              disabled: finalButtonDisabledSimplified, 
              noVariant: !variantId, 
              isAdding 
            })
          }
        }}
        onTouchEnd={(e) => {
          e.preventDefault()
          console.log("Touch end detected on mobile")
        }}
        onTouchMove={(e) => {
          e.preventDefault()
          console.log("Touch move detected on mobile")
        }}
        disabled={finalButtonDisabledSimplified}
        className="w-full uppercase mb-4 py-4 flex justify-center min-h-[48px] touch-manipulation text-base font-semibold bg-action text-action-on-primary hover:bg-action-hover active:bg-action-pressed rounded-sm disabled:bg-disabled disabled:text-disabled"
        style={{
          touchAction: 'manipulation',
          WebkitTapHighlightColor: 'transparent',
          minHeight: '48px',
          userSelect: 'none'
        }}
        data-testid="add-to-cart-button"
        aria-label={variantStock && variantHasPrice ? "Add to cart" : "Out of stock"}
      >
        {isAdding ? "Adding..." : (variantStock && variantHasPrice ? "ADD TO CART" : "OUT OF STOCK")}
      </button>
      
      {/* Seller message */}

      {user && product.seller && (
        <Chat
          user={user}
          seller={product.seller}
          buttonClassNames="w-full uppercase"
          product={product}
        />
      )}
    </div>
  )
}
