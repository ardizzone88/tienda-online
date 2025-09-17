"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useRouter, useSearchParams } from "next/navigation"

interface Category {
  id: string
  name: string
  description: string
}

interface ProductFiltersProps {
  categories: Category[]
}

export function ProductFilters({ categories }: ProductFiltersProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const currentCategory = searchParams.get("category")

  const handleCategoryFilter = (category: string | null) => {
    const params = new URLSearchParams(searchParams)
    if (category) {
      params.set("category", category)
    } else {
      params.delete("category")
    }
    router.push(`/products?${params.toString()}`)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Filtros</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <h3 className="font-semibold mb-3">Categorías</h3>
          <div className="space-y-2">
            <Button
              variant={!currentCategory ? "default" : "ghost"}
              className="w-full justify-start"
              onClick={() => handleCategoryFilter(null)}
            >
              Todas las categorías
            </Button>
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={currentCategory === category.name ? "default" : "ghost"}
                className="w-full justify-start"
                onClick={() => handleCategoryFilter(category.name)}
              >
                {category.name}
              </Button>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
