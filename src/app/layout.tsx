import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: {
    template: `%s | ${
      process.env.NEXT_PUBLIC_SITE_NAME || "PayerMart - Marketplace"
    }`,
    default: process.env.NEXT_PUBLIC_SITE_NAME || "PayerMart - Marketplace",
  },
  description:
    process.env.NEXT_PUBLIC_SITE_DESCRIPTION || "PayerMart - Marketplace",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"
    
  ),
  icons: {
    icon: "/Icon-PNG.png", 
  },
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode
  params: Promise<{ locale: string }>
}>) {
  const { locale } = await params

  return (
    <html lang={locale} className="">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Funnel+Display:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-funnel antialiased bg-primary text-secondary">
        {children}
      </body>
    </html>
  )
}
