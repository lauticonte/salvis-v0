"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { IconArrowRight, IconBrandInstagram, IconCheck, IconGift } from "@tabler/icons-react"
import Link from "next/link"

const categories = [
  { id: "all", label: "Todos" },
  { id: "gastro", label: "Gastronomía" },
  { id: "salud", label: "Salud" },
  { id: "belleza", label: "Belleza" },
  { id: "entretenimiento", label: "Entretenimiento" },
]

const features = [
  "Descuentos en gastronomía, salud, belleza y entretenimiento",
  "Activá beneficios desde la web o WhatsApp",
  "Catálogo actualizado con nuevos comercios cada mes",
]

export function FinalCTA() {
  const [activeCategory, setActiveCategory] = useState("all")

  return (
    <section className="py-16 md:py-28 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-block mb-4">
              <span className="inline-flex items-center gap-2 text-[var(--brand-500)] font-semibold text-sm uppercase tracking-wider bg-[var(--brand-100)] px-4 py-2 rounded-full">
                <IconGift className="w-4 h-4" />
                Incluido en tu plan
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-[var(--text-900)] mb-4 text-balance">
              Beneficios para clientes
            </h2>
            <p className="text-lg md:text-xl text-[var(--text-600)] max-w-2xl mx-auto text-pretty leading-relaxed">
              Accedé a descuentos en comercios adheridos. Sin trámites, sin costos extra. Activación inmediata.
            </p>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 text-sm font-semibold rounded-full transition-all ${
                  activeCategory === cat.id
                    ? "bg-[var(--brand-600)] text-white shadow-lg"
                    : "bg-white text-[var(--text-600)] border-2 border-gray-200 hover:border-[var(--brand-900)] hover:text-[var(--brand-900)]"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Main Card with Stats + Features */}
          <Card className="border-2 border-gray-200 shadow-xl overflow-hidden bg-white mb-10">
            {/* Stats Bar */}
            <div className="bg-gradient-to-r from-[var(--brand-700)] to-[var(--brand-600)] px-6 py-5">
              <div className="flex items-center justify-around text-white">
                <div className="text-center">
                  <p className="text-2xl md:text-3xl font-bold tabular-nums">20+</p>
                  <p className="text-xs md:text-sm text-white/80">Comercios</p>
                </div>
                <div className="w-px h-10 bg-white/20" />
                <div className="text-center">
                  <p className="text-2xl md:text-3xl font-bold tabular-nums">50%</p>
                  <p className="text-xs md:text-sm text-white/80">Descuento máx.</p>
                </div>
                <div className="w-px h-10 bg-white/20" />
                <div className="text-center">
                  <p className="text-2xl md:text-3xl font-bold tabular-nums">$0</p>
                  <p className="text-xs md:text-sm text-white/80">Costo extra</p>
                </div>
              </div>
            </div>
            
            {/* Features */}
            <CardContent className="p-6 md:p-8">
              <ul className="space-y-4">
                {features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-[var(--success)]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <IconCheck className="w-4 h-4 text-[var(--success)]" />
                    </div>
                    <span className="text-[var(--text-700)] leading-relaxed">{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              asChild
              className="w-full sm:w-auto bg-gradient-to-r from-[var(--brand-700)] to-[var(--brand-600)] hover:from-[var(--brand-800)] hover:to-[var(--brand-600)] text-white font-semibold text-base h-14 px-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]"
            >
              <Link href="/beneficios" className="flex items-center gap-2">
                Ver catálogo de beneficios
                <IconArrowRight className="w-5 h-5" />
              </Link>
            </Button>

            {/* Instagram button with gradient border */}
            <a
              href="https://instagram.com/organizacion_salvis"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                if (typeof window !== "undefined" && (window as any).gtag) {
                  ;(window as any).gtag("event", "click_instagram", {
                    event_category: "social",
                    event_label: "benefits_section",
                  })
                }
              }}
              className="group relative w-full sm:w-auto inline-flex items-center justify-center gap-2 font-semibold text-base h-14 px-8 rounded-lg transition-all hover:scale-[1.02]"
              style={{
                background: "linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)",
                padding: "2px",
              }}
            >
              <span className="flex items-center justify-center gap-1 w-full h-full bg-white group-hover:bg-transparent rounded-md px-6 transition-all">
                <IconBrandInstagram className="w-7! h-7! text-[#E4405F] group-hover:text-white transition-colors" />
                <span 
                  className="group-hover:text-white transition-colors"
                  style={{
                    background: "linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  Seguinos en Instagram
                </span>
              </span>
            </a>
          </div>

          {/* Trust note */}
          <p className="text-center text-sm text-[var(--text-600)] mt-8">
            Disponible para todos los clientes con póliza activa. Consultá condiciones en cada comercio.
          </p>
        </div>
      </div>
    </section>
  )
}
