"use client"

import { Divider, LogoutButton, NavigationItem } from "@/components/atoms"
import { Dropdown } from "@/components/molecules"
import LocalizedClientLink from "@/components/molecules/LocalizedLink/LocalizedLink"
import { ProfileIcon } from "@/icons"
import { HttpTypes } from "@medusajs/types"
import { useState } from "react"

export const UserDropdown = ({
  user,
}: {
  user: HttpTypes.StoreCustomer | null
}) => {
  const [open, setOpen] = useState(false)

  return (
    <div
      className="relative"
      onMouseOver={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
    >
      <LocalizedClientLink href="/user" className="relative">
        <ProfileIcon size={20}  />
      </LocalizedClientLink>
      <Dropdown show={open}>
        {user ? (
          <div className="p-1 ">
            <div className="lg:w-[200px]">
              <h3 className="uppercase heading-xs border-b p-4">
                Your account
              </h3>
            </div>
            <NavigationItem href="/user/orders">Orders</NavigationItem>
            <NavigationItem href="/user/messages">Messages</NavigationItem>
            <NavigationItem href="/user/addresses">Addresses</NavigationItem>
            <NavigationItem href="/user/returns">Returns</NavigationItem>
            <NavigationItem href="/user/reviews">Reviews</NavigationItem>
            <NavigationItem href="/user/wishlist">Wishlist</NavigationItem>
            <Divider />
            <NavigationItem href="/user/settings">Settings</NavigationItem>
            <LogoutButton />
          </div>
        ) : (
          <div className="p-1 bg-white border rounded-lg">
            <NavigationItem href="/user" className="hover:bg-[#fe7f02] hover:text-black text-black">Login</NavigationItem>
            <NavigationItem href="/user/register" className="hover:bg-[#fe7f02] hover:text-black text-black">Register</NavigationItem>
          </div>
        )}
      </Dropdown>
    </div>
  )
}
