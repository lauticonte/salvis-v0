"use client"

import { Card, CardContent } from "@/components/ui/card"
import { IconCar, IconHome, IconFileCheck, IconBuilding, IconHeart, IconShield, IconStethoscope } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel"
import { useEffect, useState } from "react"

export function Products() {
  const [api, setApi] = useState<CarouselApi>()
  const [current, setCurrent] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  const products = [
    {
      icon: IconCar,
      title: "Automotores",
      description:
        "Protección completa para tu vehículo. Cobertura contra todo riesgo, terceros completo y más opciones.",
      features: ["Todo riesgo", "Terceros completo", "Responsabilidad civil", "Asistencia 24/7"],
      color: "from-blue-500 to-blue-600",
      iconBg: "bg-blue-500",
    },
    {
      icon: IconHome,
      title: "Hogar",
      description: "Cuidamos lo que más querés. Desde tu casa hasta tus dispositivos, mascotas y bicicletas.",
      features: ["Hogar integral", "Mascotas", "Celulares y dispositivos", "Bicicletas"],
      color: "from-emerald-500 to-emerald-600",
      iconBg: "bg-emerald-500",
    },
    {
      icon: IconFileCheck,
      title: "Cauciones",
      description: "Garantías y fianzas para tus operaciones comerciales y contratos de alquiler.",
      features: ["Alquiler", "Contratos comerciales", "Licitaciones", "Aduanas"],
      color: "from-amber-500 to-amber-600",
      iconBg: "bg-amber-500",
    },
    {
      icon: IconBuilding,
      title: "Asesoramiento PYME",
      description: "Soluciones integrales para tu empresa. Protegé tu negocio con coberturas especializadas.",
      features: ["Todo riesgo operativo", "Integral de comercio", "Responsabilidad civil", "Riesgos del trabajo"],
      color: "from-purple-500 to-purple-600",
      iconBg: "bg-purple-500",
    },
    {
      icon: IconHeart,
      title: "Seguros de Vida",
      description: "Planificá tu futuro y el de tu familia. Seguros de vida y planes de retiro personalizados.",
      features: ["Vida individual", "Vida colectivo", "Retiro", "Ahorro"],
      color: "from-rose-500 to-rose-600",
      iconBg: "bg-rose-500",
    },
    {
      icon: IconStethoscope,
      title: "Salud",
      description: "Cuidá tu salud y la de tu familia. Obras sociales, prepagas y planes de salud a medida.",
      features: ["Obras sociales", "Prepagas", "Planes familiares", "Cobertura nacional"],
      color: "from-teal-500 to-teal-600",
      iconBg: "bg-teal-500",
    },
  ]

  useEffect(() => {
    if (!api) return

    setCurrent(api.selectedScrollSnap())

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap())
    })
  }, [api])

  // Auto-play carousel
  useEffect(() => {
    if (!api || isPaused) return

    const interval = setInterval(() => {
      if (api.canScrollNext()) {
        api.scrollNext()
      } else {
        // Si llegamos al final, volver al inicio
        api.scrollTo(0)
      }
    }, 5000) // Cambiar cada 5 segundos

    return () => clearInterval(interval)
  }, [api, isPaused])

  const scrollToForm = () => {
    document.getElementById("cotizar")?.scrollIntoView({ behavior: "smooth" })
  }

  const renderProductCard = (product: typeof products[0], index: number) => {
    const Icon = product.icon
    return (
      <Card
        key={index}
        className="group border-2 border-gray-200 hover:border-[var(--brand-900)] transition-all duration-300 hover:shadow-2xl overflow-hidden bg-white h-full"
      >
        <CardContent className="p-0">
          {/* Gradient Header */}
          <div className={`bg-gradient-to-br ${product.color} p-6 relative overflow-hidden`}>
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="relative z-10">
              <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Icon className="h-8 w-8 text-white" strokeWidth={2} />
              </div>
              <h3 className="font-bold text-2xl text-white mb-2">{product.title}</h3>
            </div>
          </div>

          {/* Content */}
          <div className="p-6">
            <p className="text-[var(--text-600)] leading-relaxed mb-6">{product.description}</p>

            {/* Features */}
            <ul className="space-y-2 mb-6">
              {product.features.map((feature, idx) => (
                <li key={idx} className="flex items-center gap-2 text-sm text-[var(--text-700)]">
                  <div className={`w-1.5 h-1.5 rounded-full ${product.iconBg}`} />
                  {feature}
                </li>
              ))}
            </ul>

            <Button
              onClick={scrollToForm}
              variant="outline"
              className="w-full border-2 border-[var(--brand-900)] text-[var(--brand-900)] hover:bg-[var(--brand-900)] hover:text-white font-semibold transition-all bg-transparent"
            >
              Cotizar ahora
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <section id="productos" className="py-10 md:py-28 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
        <div className="inline-block mb-4">
              <span className="inline-flex items-center gap-2 text-[var(--brand-500)] font-semibold text-sm uppercase tracking-wider bg-[var(--brand-100)] px-4 py-2 rounded-full">
                <IconShield className="w-4 h-4" />
                NUESTROS PRODUCTOS
              </span>
            </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[var(--text-900)] mb-6 text-balance">
            Coberturas para cada necesidad
          </h2>
          <p className="text-lg md:text-xl text-[var(--text-600)] max-w-3xl mx-auto text-pretty leading-relaxed">
            Más de 10 años conectando personas y empresas con soluciones a medida.
          </p>
        </div>

        {/* Mobile Carousel */}
        <div className="lg:hidden mb-12">
          <Carousel
            setApi={setApi}
            opts={{
              align: "center",
              loop: true,
              duration: 30, // Duración de la transición en ms
            }}
            className="w-full"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <CarouselContent className="-ml-2 md:-ml-4">
              {products.map((product, index) => (
                <CarouselItem key={index} className="pl-2 md:pl-4 md:basis-1/2">
                  {renderProductCard(product, index)}
                </CarouselItem>
              ))}
            </CarouselContent>

            {/* Dots Indicators */}
            <div className="flex justify-center gap-2 mt-6">
              {products.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    api?.scrollTo(index)
                    setIsPaused(true)
                    // Reanudar después de 3 segundos de inactividad
                    setTimeout(() => setIsPaused(false), 3000)
                  }}
                  className={`transition-all rounded-full ${
                    current === index
                      ? "w-8 h-2 bg-[var(--brand-900)]"
                      : "w-2 h-2 bg-gray-300 hover:bg-gray-400"
                  }`}
                  aria-label={`Ir al producto ${index + 1}`}
                />
              ))}
            </div>
          </Carousel>
        </div>

        {/* Desktop Grid */}
        <div className="hidden lg:grid lg:grid-cols-3 gap-8 mb-12">
          {products.map((product, index) => renderProductCard(product, index))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center">
          <p className="text-[var(--text-600)] mb-4">¿No encontrás lo que buscás?</p>
          <Button
            onClick={scrollToForm}
            size="lg"
            className="bg-[var(--brand-700)] hover:bg-[var(--brand-600)] text-white font-semibold text-lg h-14 px-10"
          >
            Consultá por otros productos
          </Button>
        </div>
      </div>
    </section>
  )
}
