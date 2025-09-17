"use client"

import { Header } from "@/components/header"
import { CategoryGrid } from "@/components/category-grid"
import { useLanguage } from "@/lib/i18n/language-context"

const mockCategories = [
  { id: "1", name: "Electrónicos", products: [{ count: 15 }] },
  { id: "2", name: "Computadoras", products: [{ count: 8 }] },
  { id: "3", name: "Audio", products: [{ count: 12 }] },
  { id: "4", name: "Wearables", products: [{ count: 6 }] },
]

export default function CategoriesPage() {
  const { t } = useLanguage()

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4 text-balance">Explora Nuestras Categorías</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Encuentra exactamente lo que buscas navegando por nuestras categorías organizadas
          </p>
        </div>
        <CategoryGrid categories={mockCategories} />
      </main>
    </div>
  )
}
