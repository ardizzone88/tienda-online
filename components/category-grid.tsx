import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

interface Category {
  id: string
  name: string
  description: string
  products?: { count: number }[]
}

interface CategoryGridProps {
  categories: Category[]
}

export function CategoryGrid({ categories }: CategoryGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {categories.map((category) => {
        const productCount = category.products?.[0]?.count || 0

        return (
          <Card key={category.id} className="group hover:shadow-lg transition-shadow duration-200">
            <CardHeader>
              <CardTitle className="text-xl">{category.name}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground text-pretty">{category.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">{productCount} productos</span>
                <Link href={`/products?category=${encodeURIComponent(category.name)}`}>
                  <Button variant="outline" size="sm">
                    Ver Productos
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
