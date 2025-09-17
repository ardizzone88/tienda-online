"use client"

import { ProductGrid } from "@/components/product-grid"
import { Header } from "@/components/header"
import { ProductFilters } from "@/components/product-filters"
import { useLanguage } from "@/lib/i18n/language-context"

// Mock data for products
const mockProducts = [
  {
    id: "1",
    name: "Smartphone Premium",
    price: 699.99,
    image_url: "/modern-smartphone.png",
    description: "Smartphone de última generación con cámara profesional y pantalla OLED",
    category: "Electrónicos",
    stock_quantity: 50,
  },
  {
    id: "2",
    name: "Laptop Gaming",
    price: 1299.99,
    image_url: "/gaming-laptop.png",
    description: "Laptop para gaming con procesador de alta gama y tarjeta gráfica dedicada",
    category: "Computadoras",
    stock_quantity: 25,
  },
  {
    id: "3",
    name: "Auriculares Inalámbricos",
    price: 199.99,
    image_url: "/wireless-headphones.png",
    description: "Auriculares premium con cancelación activa de ruido y sonido Hi-Fi",
    category: "Audio",
    stock_quantity: 100,
  },
  {
    id: "4",
    name: "Smartwatch",
    price: 299.99,
    image_url: "/modern-smartwatch.png",
    description: "Reloj inteligente con monitor de salud y GPS integrado",
    category: "Wearables",
    stock_quantity: 75,
  },
]

const mockCategories = [
  { id: "1", name: "Electrónicos" },
  { id: "2", name: "Computadoras" },
  { id: "3", name: "Audio" },
  { id: "4", name: "Wearables" },
]

export default function ProductsPage() {
  const { t } = useLanguage()

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="lg:w-64">
            <ProductFilters categories={mockCategories} />
          </aside>
          <div className="flex-1">
            <div className="mb-6">
              <h1 className="text-3xl font-bold mb-2">{t("products")}</h1>
              <p className="text-muted-foreground">{mockProducts.length} productos encontrados</p>
            </div>
            <ProductGrid products={mockProducts} />
          </div>
        </div>
      </main>
    </div>
  )
}
