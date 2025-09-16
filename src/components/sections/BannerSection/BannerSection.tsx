import { Button } from "@/components/atoms"
import Image from "next/image"
import LocalizedClientLink from "@/components/molecules/LocalizedLink/LocalizedLink"

export const BannerSection = () => {
  return (
    <section className="w-full">
      <div className="relative w-full h-[40vh] sm:h-[40vh] md:h-[50vh] overflow-hidden shadow-lg mx-auto">
        <Image
          src="/images/banner-section/Image.jpg"
          alt="Fashion Style"
          fill
          className="object-cover object-center"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          quality={100}
          loading="eager"
          fetchPriority="high"
          priority
        />
        <div className="absolute inset-0 bg-black/60 z-10" />

        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-4 text-center text-white px-4">
          <h2 className="text-4xl md:text-6xl font-bold mb-2">Ready to get started?</h2>
          <p className="text-lg md:text-2xl mb-4">
            Explore millions of products from trusted sellers by signing up today!
          </p>
          <LocalizedClientLink href="/user/register">
            <Button className="bg-[#fe7f02] text-black text-xl  hover:bg-orange-600">
              Signup Now
            </Button>
          </LocalizedClientLink>
        </div>
      </div>
    </section>
  )
}
