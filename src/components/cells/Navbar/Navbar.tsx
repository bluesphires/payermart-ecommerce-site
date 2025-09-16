import { HttpTypes } from "@medusajs/types"
import { CategoryNavbar,} from "@/components/molecules"

export const Navbar = ({
  categories,
}: {
  categories: HttpTypes.StoreProductCategory[]
}) => {
  return (
    <div className="flex py-4 justify-between flex-col px-2">
      <div className="hidden md:flex items-center justify-between flex-col">
        <CategoryNavbar categories={categories} />
      </div>

    </div>
  )
}
