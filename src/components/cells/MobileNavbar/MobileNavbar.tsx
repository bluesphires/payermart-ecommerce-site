"use client"

import { HttpTypes } from "@medusajs/types"
import { useState } from "react"
import { CloseIcon, HamburgerMenuIcon, HeartIcon, CollapseIcon } from "@/icons"
import LocalizedClientLink from "@/components/molecules/LocalizedLink/LocalizedLink"
import { NavbarSearch } from "@/components/molecules"
import { UserDropdown } from "@/components/cells/UserDropdown/UserDropdown"
import { CartDropdown } from "@/components/cells/CartDropdown/CartDropdown"
import CountrySelector from "@/components/molecules/CountrySelector/CountrySelector"
import { Badge } from "@/components/atoms/Badge/Badge"
import { cn } from "@/lib/utils"
import { Wishlist } from "@/types/wishlist"

export const MobileNavbar = ({
  parentCategories,
  user,
  cart,
  wishlistCount,
  regions,
}: {
  parentCategories: HttpTypes.StoreProductCategory[]
  user: any
  cart: any
  wishlistCount: number
  regions: any[]
}) => {
  const [openMenu, setOpenMenu] = useState(false)
  const [openCategories, setOpenCategories] = useState<Record<string, boolean>>({})

  const closeMenuHandler = () => {
    setOpenMenu(false)
    setOpenCategories({})
  }

  const toggleCategory = (categoryId: string) => {
    setOpenCategories(prev => ({
      ...prev,
      [categoryId]: !prev[categoryId]
    }))
  }

  return (
    <div className="lg:hidden w-full">
      {/* Top bar: Toggle | Logo | Icons */}
      <div className="flex items-center justify-between px-4 py-3 border-b bg-white shadow-sm">
        {/* Left: Toggle */}
        <div className="w-1/4 flex justify-start">
          <button 
            onClick={() => setOpenMenu(true)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <HamburgerMenuIcon />
          </button>
        </div>

        {/* Center: Logo */}
        <div className="flex flex-start mr-20">
          <LocalizedClientLink href="/">
            <img src="/PNG-Logo.png" alt="logo" className="w-[130px]" />
          </LocalizedClientLink>
        </div>

        {/* Right: Icons */}
        <div className="w-1/4 flex justify-end items-center gap-3">
          <UserDropdown user={user} />
          {user && (
            <LocalizedClientLink href="/user/wishlist" className="relative">
              <HeartIcon size={20} />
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

      {/* Searchbar below the header */}
      <div className="p-4 border-b bg-white flex justify-center">
        <NavbarSearch />
      </div>

      {/* Fullscreen toggle menu */}
      {openMenu && (
        <div className="fixed w-full h-full bg-gradient-to-b from-gray-50 to-white top-0 left-0 z-50 overflow-y-auto">
          {/* Header with close button */}
          <div className="sticky top-0 bg-white border-b shadow-sm p-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Menu</h2>
              <button 
                onClick={closeMenuHandler}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <CloseIcon size={24} />
              </button>
            </div>
          </div>

          {/* Search */}
          <div className="p-4 border-b bg-white">
            <NavbarSearch />
          </div>

          {/* Quick Actions */}
          <div className="flex justify-center gap-6 items-center p-4 bg-white border-b">
            <UserDropdown user={user} />
            {user && (
              <LocalizedClientLink href="/user/wishlist" className="relative">
                <HeartIcon size={20} className="text-gray-600" />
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

          {/* Categories Menu - IMPROVED UI */}
          <div className="px-4 pb-6">
            <div className="space-y-2">
              {parentCategories?.map((parent) => (
                <div key={parent.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                  {/* Main Category */}
                  <div className="flex items-center justify-between">
                    <LocalizedClientLink
                      href={`/categories/${parent.handle}`}
                      onClick={closeMenuHandler}
                      className="flex-1 block py-4 px-4 text-gray-900 font-medium hover:bg-gray-50 transition-colors duration-200"
                    >
                      {parent.name}
                    </LocalizedClientLink>
                    {/* Arrow for subcategories */}
                    {parent.category_children && parent.category_children.length > 0 && (
                      <button
                        onClick={() => toggleCategory(parent.id)}
                        className="p-3 text-gray-400 hover:text-gray-600 transition-colors duration-200"
                      >
                        <CollapseIcon
                          size={20}
                          className={cn(
                            "transition-transform duration-300 ease-in-out",
                            openCategories[parent.id] ? "rotate-0" : "-rotate-90"
                          )}
                        />
                      </button>
                    )}
                  </div>

                  {/* Subcategories - Animated dropdown */}
                  {parent.category_children && parent.category_children.length > 0 && (
                    <div 
                      className={cn(
                        "overflow-hidden transition-all duration-300 ease-in-out",
                        openCategories[parent.id] ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                      )}
                    >
                      <div className="bg-gray-50 border-t border-gray-100">
                        {parent.category_children.map((child, index) => (
                          <div 
                            key={child.id} 
                            className={cn(
                              "border-b border-gray-100 last:border-b-0",
                              "transition-all duration-200",
                              "hover:bg-gray-100"
                            )}
                            style={{
                              animationDelay: `${index * 50}ms`
                            }}
                          >
                            <div className="flex items-center justify-between">
                              <LocalizedClientLink
                                href={`/categories/${child.handle}`}
                                onClick={closeMenuHandler}
                                className="flex-1 block py-3 px-6 text-gray-700 font-medium hover:text-[#fe7f02] transition-colors duration-200"
                              >
                                {child.name}
                              </LocalizedClientLink>
                              {/* Arrow for sub-subcategories */}
                              <button
                                onClick={() => toggleCategory(`child-${child.id}`)}
                                className="p-3 text-gray-400 hover:text-gray-600 transition-colors duration-200"
                              >
                                <CollapseIcon
                                  size={18}
                                  className={cn(
                                    "transition-transform duration-300 ease-in-out",
                                    openCategories[`child-${child.id}`] ? "rotate-0" : "-rotate-90"
                                  )}
                                />
                              </button>
                            </div>
                            
                            {/* Sub-subcategories - Animated */}
                            {child.category_children && child.category_children.length > 0 && (
                              <div 
                                className={cn(
                                  "overflow-hidden transition-all duration-300 ease-in-out",
                                  openCategories[`child-${child.id}`] ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                                )}
                              >
                                <div className="bg-white border-l-4 border-[#fe7f02] ml-6">
                                  {child.category_children.map((subChild, subIndex) => (
                                    <LocalizedClientLink
                                      key={subChild.id}
                                      href={`/categories/${subChild.handle}`}
                                      onClick={closeMenuHandler}
                                      className="block py-2.5 px-6 text-gray-600 hover:bg-[#fe7f02] hover:text-white transition-all duration-200"
                                      style={{
                                        animationDelay: `${subIndex * 30}ms`
                                      }}
                                    >
                                      {subChild.name}
                                    </LocalizedClientLink>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
