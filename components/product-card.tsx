"use client"

import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart } from "lucide-react"
import Image from "next/image"
import { useCart } from "@/hooks/use-cart"
import { useLanguage } from "@/lib/i18n/language-context"

interface Product {
  id: string
  name: string
  description: string
  price: number
  image_url: string
  category: string
  stock_quantity: number
}

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart()
  const { t, language } = useLanguage()

  const handleAddToCart = () => {
    addItem(product)
  }

  const getTranslatedProductName = (id: string, fallback: string) => {
    const translations = t("productNames" as any)
    return translations?.[id] || fallback
  }

  const getTranslatedProductDescription = (id: string, fallback: string) => {
    const translations = t("productDescriptions" as any)
    return translations?.[id] || fallback
  }

  const getTranslatedCategory = (category: string) => {
    const translations = t("productCategories" as any)
    return translations?.[category] || category
  }

  return (
    <Card className="group hover:shadow-lg transition-shadow duration-200">
      <CardContent className="p-4">
        <div className="aspect-square relative mb-4 overflow-hidden rounded-lg bg-muted">
          <Image
            src={product.image_url || "/placeholder.svg"}
            alt={getTranslatedProductName(product.id, product.name)}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-200"
          />
        </div>
        <div className="space-y-2">
          <Badge variant="secondary" className="text-xs">
            {getTranslatedCategory(product.category)}
          </Badge>
          <h3 className="font-semibold text-lg line-clamp-2">{getTranslatedProductName(product.id, product.name)}</h3>
          <p className="text-sm text-muted-foreground line-clamp-2">
            {getTranslatedProductDescription(product.id, product.description)}
          </p>
          <div className="flex items-center justify-between">
            <span className="text-2xl font-bold text-primary">${product.price}</span>
            <span className="text-sm text-muted-foreground">
              {t("stock")}: {product.stock_quantity}
            </span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button onClick={handleAddToCart} className="w-full" disabled={product.stock_quantity === 0}>
          <ShoppingCart className="h-4 w-4 mr-2" />
          {product.stock_quantity === 0 ? t("outOfStock") : t("addToCart")}
        </Button>
      </CardFooter>
    </Card>
  )
}
