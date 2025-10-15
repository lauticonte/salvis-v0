"use client"

import { Button } from "@/components/ui/button"
import { MessageCircle } from "lucide-react"

export function FinalCTA() {
  const scrollToForm = () => {
    document.getElementById("cotizar")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="py-20 md:py-28 bg-gradient-to-br from-[var(--brand-900)] to-[var(--brand-900)] text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-balance">
            ¿Listo para proteger lo que más te importa?
          </h2>
          <p className="text-lg md:text-xl text-white/90 mb-10 text-pretty leading-relaxed">
            Obtené tu cotización gratis en minutos. Sin compromiso, sin vueltas.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              onClick={scrollToForm}
              className="bg-white text-[var(--brand-900)] hover:bg-white/90 font-semibold text-base md:text-lg h-12 md:h-14 px-8"
            >
              Cotizar ahora
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="border-2 border-white text-white hover:bg-white/10 font-semibold text-base md:text-lg h-12 md:h-14 px-8 bg-transparent"
            >
              <a
                href="https://wa.me/5491122464001?text=Hola,%20quiero%20cotizar%20mi%20seguro%20desde%20la%20web."
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  if (typeof window !== "undefined" && (window as any).gtag) {
                    ;(window as any).gtag("event", "click_whatsapp", {
                      event_category: "engagement",
                      event_label: "final_cta",
                    })
                  }
                }}
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                Abrir WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
