"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"

const clients = [
  { name: "Boca Juniors", logo: "/logos/clientes/boca-juniors.png" },
  { name: "Defensa y Justicia", logo: "/logos/clientes/defensa.png" },
  { name: "Dental Total", logo: "/logos/clientes/dentaltotal.png" },
  { name: "AMUTMIN", logo: "/logos/clientes/amutmin.png" },
  { name: "Cliente 2", logo: "/logos/clientes/cliente-2.png" },
  { name: "Varela Junior", logo: "/logos/clientes/varela-junior.png" },
  { name: "Cliente 1", logo: "/logos/clientes/cliente-1.png" },
  { name: "Cliente 3", logo: "/logos/clientes/cliente-3.png" },
  { name: "Cliente 4", logo: "/logos/clientes/cliente-4.png" },
  { name: "Cliente 5", logo: "/logos/clientes/cliente-5.png" },
  { name: "Fundación Boca", logo: "/logos/clientes/fundacion-boca.png" },
  { name: "Cliente 6", logo: "/logos/clientes/cliente-6.png" },
]

export function TrustedClients() {
  const trackRef = useRef<HTMLDivElement>(null)
  const [isPaused, setIsPaused] = useState(false)
  const positionRef = useRef(0)
  const rafRef = useRef<number>(0)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    const speed = 0.5 // pixels per frame

    const animate = () => {
      if (!isPaused && track) {
        positionRef.current -= speed

        // Get width of one set of logos
        const singleSetWidth = track.scrollWidth / 2

        // Reset position seamlessly when first set is fully scrolled
        if (Math.abs(positionRef.current) >= singleSetWidth) {
          positionRef.current = 0
        }

        // Use translate3d for GPU acceleration
        track.style.transform = `translate3d(${positionRef.current}px, 0, 0)`
      }

      rafRef.current = requestAnimationFrame(animate)
    }

    rafRef.current = requestAnimationFrame(animate)

    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current)
      }
    }
  }, [isPaused])

  return (
    <section className="py-14 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h3 className="text-2xl md:text-3xl font-bold text-[var(--text-900)] mb-3">
            Confían en nosotros
          </h3>
          <p className="text-[var(--text-600)] text-sm md:text-base max-w-xl mx-auto">
            Empresas que eligieron a Salvis para proteger lo que más importa
          </p>
          <div className="w-12 h-1 bg-[var(--brand-900)] mx-auto rounded-full mt-4" />
        </div>
      </div>

      {/* Carousel container */}
      <div 
        className="relative w-full overflow-hidden"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Animated track */}
        <div 
          ref={trackRef}
          className="flex items-center gap-16 will-change-transform"
          style={{ transform: "translate3d(0, 0, 0)" }}
        >
          {/* First set - logos a color */}
          {clients.map((client, index) => (
            <div
              key={`first-${index}`}
              className="flex-shrink-0 relative w-30 h-20 hover:scale-105 transition-transform duration-300"
            >
              <Image
                src={client.logo}
                alt={`Logo de ${client.name}`}
                fill
                sizes="100px"
                className="object-contain"
              />
            </div>
          ))}
          {/* Duplicate set for seamless loop */}
          {clients.map((client, index) => (
            <div
              key={`second-${index}`}
              className="flex-shrink-0 relative w-40 h-20 hover:scale-105 transition-transform duration-300"
            >
              <Image
                src={client.logo}
                alt={`Logo de ${client.name}`}
                fill
                sizes="100px"
                className="object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

