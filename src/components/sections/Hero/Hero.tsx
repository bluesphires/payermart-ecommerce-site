"use client"

import Image from "next/image"
import LocalizedClientLink from "@/components/molecules/LocalizedLink/LocalizedLink"
import { useEffect, useState } from "react"
import { Navbar, HeadingCategories } from "@/components/cells"

type HeroProps = {
  image: string
  heading: string
  paragraph: string
  buttons: { label: string; path: string }[]
  categories: any[]
  parentCategories: any[]
}

export const Hero = ({
  image,
  heading,
  paragraph,
  buttons,
  categories,
  parentCategories,
}: HeroProps) => {
  const banners = [
    { image: "/images/hero/Image.jpg" },
    { image: "/images/hero/Image1.jpg" },
    { image: "/images/hero/Image.jpg" },
    { image: "/images/hero/Image1.jpg" },
  ]

  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % banners.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [banners.length])

  return (
    <div className="w-full max-w-[1440px] mx-auto px-2 sm:px-4 md:px-6">
      <section className="relative w-full flex flex-col md:flex-row">
        <div className="w-full md:w-[250px] bg-[#f5f5f4] shadow-lg p-4  hidden md:block">
          <Navbar categories={categories} />
        </div>

        <div className="relative flex-1 aspect-[2/1] sm:aspect-[3/1] md:aspect-[5/2] lg:h-[450px] m-2 overflow-hidden">
          {banners.map((banner, index) => (
            <div
              key={index}
              className={`absolute inset-0 w-full transition-opacity duration-1000 ease-in-out ${
                index === currentIndex ? "opacity-100" : "opacity-0"
              }`}
            >
              <Image
                src={decodeURIComponent(banner.image)}
                alt="Hero"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-black bg-opacity-50" />
              <LocalizedClientLink
                href="/user/register"
                className="absolute inset-0 z-10"
              >
                <span className="sr-only">Go to Register</span>
              </LocalizedClientLink>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
