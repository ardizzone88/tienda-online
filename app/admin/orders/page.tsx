import { createClient } from "@/lib/supabase/server"
import { AdminOrdersPage } from "@/components/admin-orders-page"
import { redirect } from "next/navigation"

export default async function OrdersAdminPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  const { data: orders } = await supabase
    .from("orders")
    .select(`
      *,
      order_items (
        *,
        products (name, price)
      )
    `)
    .order("created_at", { ascending: false })

  return <AdminOrdersPage orders={orders || []} />
}
