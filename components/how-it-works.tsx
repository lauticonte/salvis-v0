"use client"

import { Button } from "@/components/ui/button"
import { IconFileText, IconBrandWhatsapp, IconCircleCheck } from "@tabler/icons-react"

export function HowItWorks() {
  const steps = [
    {
      number: "01",
      icon: IconFileText,
      title: "Completás el formulario",
      description: "Contanos qué tipo de seguro necesitás y algunos datos básicos. Solo te tomará 2 minutos.",
    },
    {
      number: "02",
      icon: IconBrandWhatsapp,
      title: "Te contactamos por WhatsApp",
      description: "Nuestro equipo se comunica con vos para entender mejor tus necesidades y responder tus dudas.",
    },
    {
      number: "03",
      icon: IconCircleCheck,
      title: "Te enviamos opciones y precio",
      description: "Recibís las mejores cotizaciones de múltiples aseguradoras para que elijas la que más te convenga.",
    },
  ]

  const scrollToForm = () => {
    document.getElementById("cotizar")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section id="como-funciona" className="py-16 md:py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-900)] mb-4 text-balance">Cómo funciona</h2>
          <p className="text-lg text-[var(--text-600)] max-w-2xl mx-auto text-pretty leading-relaxed">
            Tres simples pasos para obtener tu seguro ideal
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 md:gap-6 mb-12 items-stretch">
            {steps.map((step, index) => {
              const Icon = step.icon
              return (
                <div key={index} className="relative flex">
                  {index < steps.length - 1 && (
                    <div className="hidden md:block absolute top-16 left-[calc(50%+2rem)] w-[calc(100%-4rem)] h-0.5 bg-[var(--brand-200)]" />
                  )}

                  <div className="relative bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col h-full w-full">
                    <div className="absolute -top-4 left-8 w-12 h-12 rounded-full bg-[var(--brand-900)] text-white font-bold text-lg flex items-center justify-center shadow-lg">
                      {step.number}
                    </div>

                    <div className="w-16 h-16 rounded-lg bg-[var(--brand-900)]/10 flex items-center justify-center mb-4 mx-auto">
                      <Icon className="h-8 w-8 text-[var(--brand-900)]" />
                    </div>

                    <h3 className="font-semibold text-xl text-[var(--text-900)] mb-3 text-center">{step.title}</h3>
                    <p className="text-[var(--text-600)] leading-relaxed text-center flex-grow">{step.description}</p>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="text-center">
            <Button
              size="lg"
              onClick={scrollToForm}
              className="bg-[var(--brand-900)] hover:bg-[var(--brand-700)] text-white font-semibold text-base md:text-lg h-12 md:h-14 px-8"
            >
              Comenzar ahora
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
