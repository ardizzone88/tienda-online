import { createClient } from "@/lib/supabase/server"
import { AdminProductsPage } from "@/components/admin-products-page"
import { redirect } from "next/navigation"

export default async function ProductsAdminPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  const { data: products } = await supabase.from("products").select("*").order("created_at", { ascending: false })

  const { data: categories } = await supabase.from("categories").select("*")

  return <AdminProductsPage products={products || []} categories={categories || []} />
}
