import { Card, CardContent } from "@/components/ui/card"
import { IconStar } from "@tabler/icons-react"

export function Testimonials() {
  const testimonials = [
    {
      name: "María González",
      location: "Buenos Aires",
      rating: 5,
      text: "Excelente atención. Me ayudaron a encontrar un seguro de auto mucho más económico que el que tenía. Todo por WhatsApp, súper fácil.",
    },
    {
      name: "Carlos Rodríguez",
      location: "Córdoba",
      rating: 5,
      text: "Muy profesionales. Compararon varias opciones y me explicaron las diferencias. Contraté mi seguro de hogar con total confianza.",
    },
    {
      name: "Laura Martínez",
      location: "Rosario",
      rating: 5,
      text: "Rápidos y eficientes. En menos de un día tenía mi cotización. El asesoramiento fue personalizado y sin presiones.",
    },
    {
      name: "Jorge Fernández",
      location: "Mendoza",
      rating: 5,
      text: "Cuando tuve un siniestro me acompañaron en todo el proceso. Se nota la experiencia de 10 años en el rubro.",
    },
    {
      name: "Ana Silva",
      location: "La Plata",
      rating: 5,
      text: "Contraté mi seguro de vida con ellos. Me dieron varias opciones y pude elegir la que mejor se adaptaba a mi presupuesto.",
    },
  ]

  const averageRating = 5.0

  return (
    <section id="opiniones" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 md:mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <IconStar key={i} className="h-6 w-6 fill-[var(--warning)] text-[var(--warning)]" />
              ))}
            </div>
            <span className="text-2xl font-bold text-[var(--text-900)]">{averageRating}</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-900)] mb-4 text-balance">
            Lo que dicen nuestros clientes
          </h2>
          <p className="text-lg text-[var(--text-600)] max-w-2xl mx-auto text-pretty leading-relaxed">
            Miles de personas confían en nosotros para proteger lo que más valoran
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto items-stretch">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-[var(--brand-200)] flex flex-col">
              <CardContent className="p-6 flex flex-col h-full">
                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <IconStar key={i} className="h-4 w-4 fill-[var(--warning)] text-[var(--warning)]" />
                  ))}
                </div>

                {/* Testimonial Text */}
                <p className="text-[var(--text-900)] leading-relaxed mb-4 flex-grow">"{testimonial.text}"</p>

                {/* Author */}
                <div className="border-t border-[var(--brand-200)] pt-4 mt-auto">
                  <p className="font-semibold text-[var(--text-900)]">{testimonial.name}</p>
                  <p className="text-sm text-[var(--text-600)]">{testimonial.location}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
