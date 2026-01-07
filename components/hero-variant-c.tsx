"use client"
import { Button } from "@/components/ui/button"
import { IconBrandWhatsapp, IconShield, IconUsers, IconTrendingUp, IconStar, IconCircleCheck, IconQuote } from "@tabler/icons-react"

export function HeroVariantC() {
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
      {/* Subtle background accents */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-400 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-teal-300 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 py-12 md:py-16 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center max-w-7xl mx-auto">
          {/* Left Column: Content */}
          <div className="text-center lg:text-left">
            {/* Eyebrow badges */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-2 mb-6">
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
              Asegurate mejor, pagando menos
            </h1>

            {/* Subcopy */}
            <p
              className="text-white/90 mb-6 md:mb-8 leading-relaxed max-w-[60ch]"
              style={{ fontSize: "clamp(16px, 2.2vw, 20px)" }}
            >
              +20 compañías y asesoramiento humano por WhatsApp
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center mb-8">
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
            <div className="flex flex-wrap justify-center lg:justify-start items-center gap-4 text-sm text-white/80">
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

          {/* Right Column: Testimonial Card */}
          <div className="w-full max-w-md mx-auto lg:mx-0">
            <div
              className="bg-white rounded-[var(--radius)] p-6 md:p-8 shadow-2xl relative"
              style={{ boxShadow: "var(--shadow)" }}
            >
              <IconQuote className="absolute top-4 right-4 w-8 h-8 text-[var(--brand-200)]" />

              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[var(--brand-600)] to-[var(--brand-900)] flex items-center justify-center text-white text-xl font-bold">
                  MR
                </div>
                <div>
                  <p className="font-bold text-[var(--text-900)]">María Rodríguez</p>
                  <p className="text-sm text-[var(--text-600)]">Cliente desde 2022</p>
                </div>
              </div>

              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <IconStar key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                ))}
                <span className="ml-2 text-sm font-semibold text-[var(--text-900)]">4.8/5</span>
              </div>

              <p className="text-[var(--text-900)] leading-relaxed mb-4">
                "Encontré el seguro perfecto para mi auto en minutos. El asesoramiento por WhatsApp fue excelente y me
                ahorraron un 30% comparado con mi seguro anterior."
              </p>

              <div className="flex items-center gap-2 pt-4 border-t border-[var(--brand-200)]">
                <div className="w-8 h-8 rounded bg-[var(--brand-900)] flex items-center justify-center">
                  <Shield className="w-5 h-5 text-white" />
                </div>
                <p className="text-sm text-[var(--text-600)]">
                  Asegurado con <span className="font-semibold text-[var(--text-900)]">Federación Patronal</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
