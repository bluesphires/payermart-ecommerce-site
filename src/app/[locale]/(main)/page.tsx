import {
  AlgoliaTrendingListings,
  BannerSection,
  Hero,
  HomeCategories,
  HomePopularBrandsSection,
  HomeProductSection,
  ShopByStyleSection,
} from "@/components/sections"
import { listCategories } from "@/lib/data/categories"
import { PARENT_CATEGORIES } from "@/const"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Home",
  description:
    "PayerMart is an innovative online marketplace platform that connects buyers and sellers to trade securely.",
  icons: {
    icon: "/Icon-PNG.png", 
  },
  openGraph: {
    title: "PayerMart - Marketplace",
    description:
      "PayerMart is an innovative online marketplace platform that connects buyers and sellers to trade securely.",
    url: process.env.NEXT_PUBLIC_BASE_URL,
    siteName: "PayerMart - Marketplace",
    type: "website",
    images: [
      {
        url: "/B2C_Storefront_Open_Graph.png",
        width: 1200,
        height: 630,
        alt: "Mercur B2C Demo - Marketplace Storefront",
      },
    ],
  },
}

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params

  // ✅ Fetch the categories here
  const { parentCategories } = await listCategories()

  return (
    <main className="flex flex-col gap-8 row-start-2 items-center sm:items-start text-primary">
      <Hero
        image="/images/hero/Image.jpg"
        heading="Snag your style in a flash"
        paragraph="Buy, sell, and discover pre-loved gems from the trendiest brands."
        buttons={[
          { label: "Buy now", path: "/categories" },
          {
            label: "Sell now",
            path:
              process.env.NEXT_PUBLIC_ALGOLIA_ID === "UO3C5Y8NHX"
                ? "https://vendor-sandbox.vercel.app/"
                : "https://vendor.mercurjs.com",
          },
        ]}
        categories={parentCategories}
        parentCategories={parentCategories}
      />

      <div className="px-4 lg:px-8 w-full bg-[#feca98] font-bold">
        <HomeProductSection heading="latest listings" locale={locale} home />
      </div>

      <div className="px-4 lg:px-8 w-full">
        <HomeCategories heading="SHOP BY CATEGORY" locale={locale} />
      </div>

      <BannerSection />
      <ShopByStyleSection locale={locale} />
    </main>
  )
}
