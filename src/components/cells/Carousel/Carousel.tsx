"use client"

import useEmblaCarousel from "embla-carousel-react"
import { type EmblaOptionsType, type EmblaCarouselType } from "embla-carousel"
import { useCallback, useEffect, useState } from "react"
import { Indicator } from "@/components/atoms"
import { ArrowLeftIcon, ArrowRightIcon } from "@/icons"
import tailwindConfig from "../../../../tailwind.config"


type CustomCarouselProps = {
  variant?: "light" | "dark"
  items: React.ReactNode[]
  align?: EmblaOptionsType["align"]
}

export const CustomCarousel: React.FC<CustomCarouselProps> = ({
  variant = "light",
  items,
  align = "start",
}) => {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align,
    containScroll: "trimSnaps",
  })

  const [selectedIndex, setSelectedIndex] = useState(0)
  const maxStep = items.length

  const onSelect = useCallback((api: EmblaCarouselType) => {
    setSelectedIndex(api.selectedScrollSnap())
  }, [])

  useEffect(() => {
    if (!emblaApi) return
    onSelect(emblaApi)
    emblaApi.on("reInit", onSelect).on("select", onSelect)
  }, [emblaApi, onSelect])

  const changeSlideHandler = useCallback(
    (index: number) => {
      if (!emblaApi) return
      emblaApi.scrollTo(index)
    },
    [emblaApi]
  )

  const arrowColor: Record<"light" | "dark", string> = {
    light: tailwindConfig.theme.extend.colors.primary,
    dark: tailwindConfig.theme.extend.colors.tertiary,
  }

  // Safety check for items - moved after all hooks
  if (!items || items.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500">No items to display</p>
      </div>
    )
  }

  return (
    <div className="embla relative w-full flex flex-col items-center">
      {/* Carousel Viewport */}
      <div
        className="embla__viewport overflow-hidden w-full max-w-screen-xl mx-auto"
        ref={emblaRef}
      >
        <div className="embla__container flex gap-8 px-6 sm:px-4">
          {items.map((slide, i) => (
            <div
              key={i}
              className="
                embla__slide shrink-0 grow-0 
                basis-[280px]        /* 👈 Fixed width on mobile */
                sm:basis-[240px]     /* 👈 Fixed width on small screens */
                md:basis-[220px]     /* 👈 Fixed width on medium screens */
                lg:basis-[200px]     /* 👈 Fixed width on large screens */
                xl:basis-[180px]     /* 👈 Fixed width on extra large screens */
              "
            >
              {slide}
            </div>
          ))}
        </div>
      </div>

      {/* Navigation + Indicator */}
      <div className="flex justify-between items-center w-full mt-4 px-4 max-w-screen-xl">
        <div className="w-1/2">
          <Indicator
            variant={variant}
            maxStep={maxStep}
            step={selectedIndex + 1}
          />
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => changeSlideHandler(selectedIndex - 1)}
            aria-label="Previous Slide"
          >
            <ArrowLeftIcon color={arrowColor[variant]} />
          </button>
          <button
            onClick={() => changeSlideHandler(selectedIndex + 1)}
            aria-label="Next Slide"
          >
            <ArrowRightIcon color={arrowColor[variant]} />
          </button>
        </div>
      </div>
    </div>
  )
}
