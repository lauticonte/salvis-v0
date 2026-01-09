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
      question: "¿Cómo puedo obtener mi documentación?",
      answer:
        "Cada compañía cuenta con su propia app o sitio de autogestión donde podés descargar pólizas, credenciales y comprobantes. También podés solicitarla directamente a tu productor y te la enviamos por WhatsApp o email.",
    },
    {
      question: "¿Qué tipos de seguros ofrecen?",
      answer:
        "Ofrecemos seguros de auto, hogar, vida, salud, comercio, viajero y más. Trabajamos con coberturas para particulares y empresas.",
    },
    {
      question: "¿Qué medios de pago aceptan?",
      answer:
        "Aceptamos débito automático por CBU (cuenta bancaria, no CVU) y pago en efectivo mediante cupón de pago. El débito automático es la opción más cómoda para no preocuparte por vencimientos.",
    },
    {
      question: "¿Qué pasa si tengo un siniestro?",
      answer:
        "Comunicate con Salvis en primera instancia para que iniciemos la gestión. En caso de lesiones personales, llamá de inmediato al 0800 de tu compañía aseguradora. Recordá que tenés 72 horas para comunicar el siniestro a tu productor.",
    },
  ]

  return (
    <section className="py-16 md:py-24 bg-white">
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
