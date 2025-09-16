import { usePathname, useRouter, useSearchParams } from "next/navigation"

const useUpdateSearchParams = () => {
  const router = useRouter()
  const searchParams = useSearchParams()
  const pathname = usePathname()

  const updateSearchParams = (field: string, value: string | null) => {
    console.log("useUpdateSearchParams called with:", { field, value, pathname })
    
    const updatedSearchParams = new URLSearchParams(searchParams.toString())
    if (!value) {
      updatedSearchParams.delete(field)
      console.log("Deleted field:", field)
    } else {
      updatedSearchParams.set(field, value)
      console.log("Set field:", field, "to value:", value)
    }

    const newUrl = `${pathname}?${updatedSearchParams}`
    console.log("Navigating to:", newUrl)
    
    router.push(newUrl, {
      scroll: false,
    })
  }

  return updateSearchParams
}

export default useUpdateSearchParams
