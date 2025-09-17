import { createClient } from "@/lib/supabase/server"
import { AdminDashboard } from "@/components/admin-dashboard"
import { redirect } from "next/navigation"

export default async function AdminPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  // Get dashboard stats
  const [{ count: totalProducts }, { count: totalOrders }, { data: recentOrders }] = await Promise.all([
    supabase.from("products").select("*", { count: "exact", head: true }),
    supabase.from("orders").select("*", { count: "exact", head: true }),
    supabase
      .from("orders")
      .select(`
        *,
        order_items (
          *,
          products (name)
        )
      `)
      .order("created_at", { ascending: false })
      .limit(5),
  ])

  // Calculate total revenue
  const { data: orders } = await supabase.from("orders").select("total_amount")
  const totalRevenue = orders?.reduce((sum, order) => sum + Number.parseFloat(order.total_amount), 0) || 0

  return (
    <AdminDashboard
      stats={{
        totalProducts: totalProducts || 0,
        totalOrders: totalOrders || 0,
        totalRevenue,
      }}
      recentOrders={recentOrders || []}
    />
  )
}
