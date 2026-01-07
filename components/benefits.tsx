import { Card, CardContent } from "@/components/ui/card"
import { IconCurrencyDollar, IconUsers, IconShield, IconCreditCard, IconClock, IconAward } from "@tabler/icons-react"

export function Benefits() {
  const benefits = [
    {
      icon: IconCurrencyDollar,
      title: "Mejores precios",
      description: "Comparamos múltiples aseguradoras para encontrar la cobertura ideal al mejor precio del mercado.",
    },
    {
      icon: IconUsers,
      title: "Asesoramiento independiente",
      description:
        "Te ayudamos a elegir sin compromisos. Nuestro objetivo es que encuentres el seguro perfecto para vos.",
    },
    {
      icon: IconShield,
      title: "Gestión de siniestros",
      description: "Te acompañamos en todo el proceso. Gestionamos tu siniestro de principio a fin sin complicaciones.",
    },
    {
      icon: IconCreditCard,
      title: "Pago flexible",
      description: "Elegí la forma de pago que mejor se adapte a tus necesidades: mensual, trimestral o anual.",
    },
    {
      icon: IconClock,
      title: "Respuesta rápida",
      description: "Recibí tu cotización en menos de 24 horas hábiles. Atención personalizada cuando la necesites.",
    },
    {
      icon: IconAward,
      title: "10 años de experiencia",
      description:
        "Una década conectando personas con las mejores coberturas. Miles de clientes satisfechos nos respaldan.",
    },
  ]

  return (
    <section id="coberturas" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-900)] mb-4 text-balance">
            ¿Por qué elegir Salvis?
          </h2>
          <p className="text-lg text-[var(--text-600)] max-w-2xl mx-auto text-pretty leading-relaxed">
            Somos tu aliado en la búsqueda del seguro perfecto
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <Card key={index} className="border-[var(--brand-200)] hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-[var(--brand-900)] flex items-center justify-center">
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg text-[var(--text-900)] mb-2">{benefit.title}</h3>
                      <p className="text-[var(--text-600)] leading-relaxed text-sm">{benefit.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
