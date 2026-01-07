"use client"

import { Button } from "@/components/ui/button"
import { IconBrandWhatsapp, IconShield, IconUsers, IconTrendingUp, IconStar, IconCircleCheck } from "@tabler/icons-react"

export function HeroVariantB() {
  const handleWhatsAppClick = () => {
    if (typeof window !== "undefined" && (window as any).gtag) {
      ;(window as any).gtag("event", "click_whatsapp_hero", {
        event_category: "engagement",
        event_label: "whatsapp_cta",
      })
    }
  }

  const handleCTAClick = () => {
    if (typeof window !== "undefined" && (window as any).gtag) {
      ;(window as any).gtag("event", "click_cta_hero", {
        event_category: "engagement",
        event_label: "primary_cta",
      })
    }
  }

  return (
    <section className="relative min-h-[70vh] md:min-h-[85vh] flex items-center bg-[var(--brand-900)] text-white overflow-hidden">
      {/* Radial gradient background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 30% 50%, rgba(25, 78, 102, 0.4) 0%, transparent 50%), radial-gradient(circle at 70% 50%, rgba(51, 98, 119, 0.3) 0%, transparent 50%)",
        }}
      />

      {/* Icon pattern overlay - hand + lock from logo */}
      <div className="absolute inset-0 opacity-[0.08]">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="logo-pattern" x="0" y="0" width="120" height="120" patternUnits="userSpaceOnUse">
              {/* Simplified lock icon */}
              <rect x="45" y="50" width="30" height="25" rx="3" fill="currentColor" opacity="0.5" />
              <path
                d="M50 50 V45 Q50 40 55 40 H65 Q70 40 70 45 V50"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
                opacity="0.5"
              />
              <circle cx="60" cy="62" r="3" fill="white" opacity="0.7" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#logo-pattern)" />
        </svg>
      </div>

      <div className="container mx-auto px-4 py-12 md:py-16 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Eyebrow badges */}
          <div className="flex flex-wrap justify-center gap-2 mb-6">
            <span className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-sm rounded-full px-3 py-1.5 text-sm font-medium border border-white/20">
              <IconShield className="w-4 h-4" />
              10 años
            </span>
            <span className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-sm rounded-full px-3 py-1.5 text-sm font-medium border border-white/20">
              <IconUsers className="w-4 h-4" />
              +20 aseguradoras
            </span>
            <span className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-sm rounded-full px-3 py-1.5 text-sm font-medium border border-white/20">
              <IconTrendingUp className="w-4 h-4" />
              Mejores precios
            </span>
          </div>

          {/* H1 with responsive clamp sizing */}
          <h1
            className="font-bold mb-4 md:mb-6 text-balance leading-[1.1]"
            style={{ fontSize: "clamp(34px, 6.5vw, 56px)" }}
          >
            Cotizá hoy. Elegí tranquilo.
          </h1>

          {/* Subcopy */}
          <p
            className="text-white/90 mb-8 md:mb-10 leading-relaxed max-w-[60ch] mx-auto"
            style={{ fontSize: "clamp(16px, 2.2vw, 20px)" }}
          >
            10 años conectando clientes con las coberturas más convenientes
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8 md:mb-10">
            <Button
              size="lg"
              onClick={() => {
                handleCTAClick()
                document.getElementById("cotizar")?.scrollIntoView({ behavior: "smooth" })
              }}
              className="w-full sm:w-auto bg-white text-[var(--brand-900)] hover:bg-gray-100 font-semibold h-[44px] px-8 shadow-lg transition-all hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Cotizar gratis
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="w-full sm:w-auto border-2 border-white text-white hover:bg-white hover:text-[var(--brand-900)] font-semibold h-[44px] px-8 bg-white/5 backdrop-blur-sm transition-all hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <a
                href="https://wa.me/5491122464001?text=Hola,%20quiero%20cotizar%20mi%20seguro"
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleWhatsAppClick}
                className="flex items-center"
              >
                <IconBrandWhatsapp className="h-5 w-5" />
                WhatsApp
              </a>
            </Button>
          </div>

          {/* Trust indicators */}
          <div className="flex flex-wrap justify-center items-center gap-4 text-sm text-white/80">
            <div className="flex items-center gap-1.5">
              <IconStar className="w-4 h-4 text-yellow-400 fill-yellow-400" />
              <span className="font-medium">5,000+ clientes</span>
            </div>
            <div className="w-px h-4 bg-white/30" />
            <div className="flex items-center gap-1.5">
              <IconCircleCheck className="w-4 h-4" />
              <span className="font-medium">Atención personalizada</span>
            </div>
            <div className="w-px h-4 bg-white/30 hidden sm:block" />
            <div className="hidden sm:flex items-center gap-1.5">
              <IconShield className="w-4 h-4" />
              <span className="font-medium">Sin compromiso</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
