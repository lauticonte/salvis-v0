import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export function FAQ() {
  const faqs = [
    {
      question: "¿Con qué compañías trabajan?",
      answer:
        "Trabajamos con múltiples aseguradoras líderes del mercado argentino para ofrecerte el mejor precio y cobertura. Comparamos opciones de las principales compañías para que puedas elegir la que más te convenga.",
    },
    {
      question: "¿Cuánto tarda la cotización?",
      answer:
        "Menos de 24 horas hábiles. Una vez que completás el formulario, nuestro equipo analiza tu caso y te contacta por WhatsApp con las mejores opciones disponibles.",
    },
    {
      question: "¿Cómo recibo mi propuesta?",
      answer:
        "Por WhatsApp o email, como prefieras. Te enviamos todas las opciones con detalles de cobertura y precio para que puedas comparar fácilmente y tomar la mejor decisión.",
    },
    {
      question: "¿Tiene algún costo el servicio de asesoramiento?",
      answer:
        "No, nuestro servicio de asesoramiento es completamente gratuito. Solo pagás el seguro que contrates directamente a la aseguradora.",
    },
    {
      question: "¿Qué tipos de seguros ofrecen?",
      answer:
        "Ofrecemos seguros de auto, hogar, vida, salud, comercio, viajero y más. Trabajamos con coberturas para particulares y empresas.",
    },
    {
      question: "¿Puedo cambiar mi seguro actual?",
      answer:
        "Sí, podemos ayudarte a cambiar tu seguro actual por uno mejor. Analizamos tu póliza vigente y te mostramos opciones más convenientes.",
    },
    {
      question: "¿Qué pasa si tengo un siniestro?",
      answer:
        "Te acompañamos en todo el proceso. Gestionamos tu siniestro con la aseguradora de principio a fin para que sea lo más simple posible.",
    },
  ]

  return (
    <section className="py-16 md:py-24 bg-[var(--muted)]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-900)] mb-4 text-balance">
            Preguntas frecuentes
          </h2>
          <p className="text-lg text-[var(--text-600)] max-w-2xl mx-auto text-pretty leading-relaxed">
            Resolvemos tus dudas sobre nuestro servicio
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-white border border-[var(--brand-200)] rounded-lg px-6"
              >
                <AccordionTrigger className="text-left font-semibold text-[var(--text-900)] hover:text-[var(--brand-900)] hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-[var(--text-600)] leading-relaxed">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
