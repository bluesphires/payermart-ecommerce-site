import { HttpTypes } from "@medusajs/types"
import { CartDropdown } from "@/components/cells/CartDropdown/CartDropdown"
import { HeadingCategories } from "@/components/cells/HeadingCategories/HeadingCategories"
import { MobileNavbar } from "@/components/cells/MobileNavbar/MobileNavbar"
import { Navbar } from "@/components/cells/Navbar/Navbar"
import { UserDropdown } from "@/components/cells/UserDropdown/UserDropdown"
import { NavbarSearch } from "@/components/molecules"
import { HeartIcon } from "@/icons"
import { listCategories } from "@/lib/data/categories"
import { PARENT_CATEGORIES } from "@/const"
import { retrieveCart } from "@/lib/data/cart"
import { retrieveCustomer } from "@/lib/data/customer"
import { getUserWishlists } from "@/lib/data/wishlist"
import { Wishlist } from "@/types/wishlist"
import { Badge } from "@/components/atoms"
import CountrySelector from "@/components/molecules/CountrySelector/CountrySelector"
import { listRegions } from "@/lib/data/regions"
import LocalizedClientLink from "@/components/molecules/LocalizedLink/LocalizedLink"

export const Header = async () => {
  const cart = await retrieveCart().catch(() => null)
  const user = await retrieveCustomer()
  let wishlist: Wishlist[] = []
  if (user) {
    const response = await getUserWishlists()
    wishlist = response.wishlists
  }

  const regions = await listRegions()
  const wishlistCount = wishlist?.[0]?.products.length || 0

  const { categories, parentCategories, childCategories } = (await listCategories()) as {
    categories: HttpTypes.StoreProductCategory[]
    parentCategories: HttpTypes.StoreProductCategory[]
    childCategories: HttpTypes.StoreProductCategory[]
  }

  return (
    <header className="bg-white text-white w-full z-50">
      <div className="mx-auto w-full max-w-[1450px]">
        <div className="lg:hidden">
          <MobileNavbar
            parentCategories={parentCategories}
            user={user}
            cart={cart}
            wishlistCount={wishlistCount}
            regions={regions}
          />
        </div>
        <div className="hidden lg:flex items-center justify-between py-4 px-4 text-sm w-full">
          <LocalizedClientLink href="/" className="text-2xl font-bold">
            <img src="/PNG-Logo.png" alt="logo" className="w-[150px]" />
          </LocalizedClientLink>

          <div className="flex-1 max-w-md px-4">
            <NavbarSearch />
          </div>

          <div className="flex items-center gap-6">
            <UserDropdown user={user} />
            {user && (
              <LocalizedClientLink href="/user/wishlist" className="relative">
                <HeartIcon size={20} className="text-white" />
                {Boolean(wishlistCount) && (
                  <Badge className="absolute -top-2 -right-2 w-4 h-4 p-0">
                    {wishlistCount}
                  </Badge>
                )}
              </LocalizedClientLink>
            )}
            <CartDropdown cart={cart} />
            <CountrySelector regions={regions} />
          </div>
        </div>
      </div>
      <div className="hidden lg:block border-t border-b border-black">
        <div className="mx-auto w-full max-w-[1500px] px-4 py-1 text-sm font-semibold">
          <Navbar categories={parentCategories} />
        </div>
      </div>
    </header>
  )
}
