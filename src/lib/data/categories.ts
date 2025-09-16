import { sdk } from "@/lib/config"
import { HttpTypes } from "@medusajs/types"

interface CategoriesProps {
  query?: Record<string, any>
  headingCategories?: string[]
}

// Recursive function to build category tree with nested children
const buildCategoryTree = (
  categories: HttpTypes.StoreProductCategory[],
  parentId: string | null = null
): HttpTypes.StoreProductCategory[] => {
  return categories
    .filter(category => category.parent_category_id === parentId)
    .map(category => ({
      ...category,
      category_children: buildCategoryTree(categories, category.id)
    }))
}

// Fallback method to manually build category tree if API doesn't return nested data
const buildCategoryTreeManually = (
  categories: HttpTypes.StoreProductCategory[]
): HttpTypes.StoreProductCategory[] => {
  console.log("Building category tree manually from", categories.length, "categories")
  
  // Create a map of all categories by ID with empty children arrays
  const categoryMap = new Map<string, HttpTypes.StoreProductCategory>()
  
  // First pass: create all category objects with empty children arrays
  categories.forEach(cat => {
    categoryMap.set(cat.id, { 
      ...cat, 
      category_children: [] 
    })
  })
  
  // Second pass: build the parent-child relationships
  const rootCategories: HttpTypes.StoreProductCategory[] = []
  
  categories.forEach(category => {
    const categoryWithChildren = categoryMap.get(category.id)!
    
    if (category.parent_category_id) {
      // This is a child category - add it to its parent's children
      const parent = categoryMap.get(category.parent_category_id)
      if (parent) {
        parent.category_children.push(categoryWithChildren)
        console.log(`Added ${category.name} as child of ${parent.name}`)
      } else {
        console.warn(`Parent category ${category.parent_category_id} not found for ${category.name}`)
      }
    } else {
      // This is a root category
      rootCategories.push(categoryWithChildren)
      console.log(`Added ${category.name} as root category`)
    }
  })
  
  console.log("Built tree with", rootCategories.length, "root categories")
  return rootCategories
}

export const listCategories = async ({
  query,
  headingCategories = [],
}: Partial<CategoriesProps> = {}) => {
  const limit = query?.limit || 100

  // First, try to get all categories without nesting to see the full structure
  const allCategories = await sdk.client
    .fetch<{
      product_categories: HttpTypes.StoreProductCategory[]
    }>("/store/product-categories", {
      query: {
        fields: "handle, name, rank, parent_category_id",
        limit: 1000, // Get all categories
        ...query,
      },
      cache: "no-cache",
    })
    .then(({ product_categories }) => product_categories)

  console.log("All categories (flat):", allCategories.length)
  
  // Build the complete category tree manually since Medusa API doesn't return nested data
  const finalCategoryTree = buildCategoryTreeManually(allCategories)
  
  // Get parent categories (categories without parent_category_id)
  const parentCategories = finalCategoryTree.filter(category => !category.parent_category_id)

  console.log("Final category tree built manually")
  console.log("Parent categories count:", parentCategories.length)
  
  // Log the structure to verify it's working
  parentCategories.forEach((parent, index) => {
    console.log(`Parent ${index}: ${parent.name}`, {
      id: parent.id,
      childCount: parent.category_children?.length || 0
    })
    
    if (parent.category_children && parent.category_children.length > 0) {
      parent.category_children.forEach((child, childIndex) => {
        console.log(`  Child ${childIndex}: ${child.name}`, {
          id: child.id,
          subChildCount: child.category_children?.length || 0
        })
        
        // Log sub-subcategories if they exist
        if (child.category_children && child.category_children.length > 0) {
          child.category_children.forEach((subChild, subChildIndex) => {
            console.log(`    Sub-Child ${subChildIndex}: ${subChild.name}`)
          })
        }
      })
    }
  })

  return {
    categories: finalCategoryTree,
    parentCategories: parentCategories,
    childCategories: allCategories.filter(category => category.parent_category_id),
  }
}

export const getCategoryByHandle = async (categoryHandle: string[]) => {
  const handle = `${categoryHandle.join("/")}`

  return sdk.client
    .fetch<HttpTypes.StoreProductCategoryListResponse>(
      `/store/product-categories`,
      {
        query: {
          fields: "*category_children",
          handle,
        },
        // next,
        cache: "no-cache",
      }
    )
    .then(({ product_categories }) => product_categories[0])
}
