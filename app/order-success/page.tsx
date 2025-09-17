import { createClient } from "@/lib/supabase/server"
import { Header } from "@/components/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle } from "lucide-react"
import Link from "next/link"
import { redirect } from "next/navigation"

export default async function OrderSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ orderId?: string }>
}) {
  const params = await searchParams
  const { orderId } = params

  if (!orderId) {
    redirect("/")
  }

  const supabase = await createClient()

  const { data: order } = await supabase
    .from("orders")
    .select(`
      *,
      order_items (
        *,
        products (name, price)
      )
    `)
    .eq("id", orderId)
    .single()

  if (!order) {
    redirect("/")
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto text-center">
          <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-6" />
          <h1 className="text-3xl font-bold mb-4">¡Pedido Confirmado!</h1>
          <p className="text-muted-foreground mb-8">
            Gracias por tu compra. Hemos recibido tu pedido y lo procesaremos pronto.
          </p>

          <Card className="text-left mb-8">
            <CardHeader>
              <CardTitle>Detalles del Pedido #{order.id.slice(0, 8)}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2">Productos:</h3>
                {order.order_items.map((item: any) => (
                  <div key={item.id} className="flex justify-between">
                    <span>
                      {item.products.name} x {item.quantity}
                    </span>
                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="border-t pt-4">
                <div className="flex justify-between font-semibold">
                  <span>Total:</span>
                  <span>${order.total_amount}</span>
                </div>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Estado:</h3>
                <span className="capitalize bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-sm">
                  {order.status}
                </span>
              </div>
            </CardContent>
          </Card>

          <div className="flex gap-4 justify-center">
            <Link href="/products">
              <Button>Continuar Comprando</Button>
            </Link>
            <Link href="/">
              <Button variant="outline">Volver al Inicio</Button>
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}
