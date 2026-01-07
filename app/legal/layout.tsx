import type { ReactNode } from "react"
import { Navbar } from "@/components/navbar"

import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"

export default function LegalLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header con fondo oscuro para que se vea el logo blanco */}
      <div className="bg-[var(--brand-900)]">
        <Navbar />
        {/* Spacer para el navbar absolute */}
        <div className="h-24 md:h-28" />
      </div>
      <main className="flex-1 py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            {children}
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  )
}

