"use client"

import { IconBrandWhatsapp } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"

export function WhatsAppButton() {
  const handleClick = () => {
    // Track event for analytics
    if (typeof window !== "undefined" && (window as any).gtag) {
      ;(window as any).gtag("event", "click_whatsapp", {
        event_category: "engagement",
        event_label: "floating_button",
      })
    }
  }

  return (
    <a
      href="https://wa.me/5491122464001?text=Hola,%20quiero%20cotizar%20mi%20seguro%20desde%20la%20web."
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className="fixed bottom-6 right-6 z-40 group whatsapp-float transition-opacity duration-200"
      aria-label="Contactar por WhatsApp"
    >
      <Button
        size="lg"
        className="h-14 w-14 md:h-16 md:w-16 rounded-full bg-[#25D366] hover:bg-[#20BA5A] shadow-lg hover:shadow-xl transition-all duration-300 group-hover:scale-110 p-0 flex items-center justify-center"
      >
        <IconBrandWhatsapp className="!h-8 !w-8 md:!h-10 md:!w-10 text-white" />
      </Button>

      {/* Tooltip */}
      <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-[var(--text-900)] text-white text-sm font-medium px-3 py-2 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-lg">
        Escribinos por WhatsApp
      </span>
    </a>
  )
}
