"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Minus, Plus, Trash2 } from "lucide-react"
import Image from "next/image"
import { useCart } from "@/hooks/use-cart"

interface CartItemProps {
  item: {
    id: string
    name: string
    price: number
    image_url: string
    quantity: number
    stock_quantity: number
  }
}

export function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeItem } = useCart()

  const incrementQuantity = () => {
    if (item.quantity < item.stock_quantity) {
      updateQuantity(item.id, item.quantity + 1)
    }
  }

  const decrementQuantity = () => {
    if (item.quantity > 1) {
      updateQuantity(item.id, item.quantity - 1)
    }
  }

  const handleRemove = () => {
    removeItem(item.id)
  }

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex gap-4">
          {/* Product Image */}
          <div className="w-24 h-24 relative overflow-hidden rounded-lg bg-gray-100 flex-shrink-0">
            <Image src={item.image_url || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
          </div>

          {/* Product Details */}
          <div className="flex-1 space-y-2">
            <h3 className="font-semibold text-lg line-clamp-2">{item.name}</h3>
            <p className="text-2xl font-bold text-primary">${item.price}</p>

            {/* Quantity Controls */}
            <div className="flex items-center gap-4">
              <div className="flex items-center border rounded-lg">
                <Button variant="ghost" size="sm" onClick={decrementQuantity} disabled={item.quantity <= 1}>
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="px-4 py-2 min-w-[3rem] text-center">{item.quantity}</span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={incrementQuantity}
                  disabled={item.quantity >= item.stock_quantity}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>

              <Button
                variant="ghost"
                size="sm"
                onClick={handleRemove}
                className="text-destructive hover:text-destructive"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>

            {/* Stock Warning */}
            {item.quantity >= item.stock_quantity && (
              <p className="text-sm text-amber-600">Cantidad máxima disponible</p>
            )}
          </div>

          {/* Item Total */}
          <div className="text-right">
            <p className="text-lg font-semibold">${(item.price * item.quantity).toFixed(2)}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
