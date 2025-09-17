"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useLanguage } from "@/lib/i18n/language-context"

export function Hero() {
  const { t } = useLanguage()

  return (
    <section
      className="relative py-20 overflow-hidden"
      style={{ background: "linear-gradient(to right, #1e40af, #3730a3, #7c3aed)" }}
    >
      <div className="container mx-auto px-4 text-center relative z-10">
        <h1 className="text-5xl font-bold mb-6 text-balance drop-shadow-lg" style={{ color: "#ffffff" }}>
          {t("heroTitle")}
        </h1>
        <p className="text-xl mb-8 max-w-2xl mx-auto text-pretty drop-shadow-md" style={{ color: "#ffffff" }}>
          {t("heroSubtitle")}
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Link href="/products">
            <Button
              size="lg"
              style={{ backgroundColor: "#ffffff", color: "#1e40af" }}
              className="hover:bg-blue-50 font-semibold shadow-lg border-0"
            >
              {t("viewProducts")}
            </Button>
          </Link>
          <Link href="/categories">
            <Button
              size="lg"
              variant="outline"
              style={{ borderColor: "#ffffff", color: "#ffffff", backgroundColor: "transparent" }}
              className="border-2 hover:bg-white hover:text-blue-700 font-semibold shadow-lg backdrop-blur-sm bg-transparent"
            >
              {t("exploreCategories")}
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
