"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"

const companies = [
  { name: "Prevención ART", logo: "/logos/prevencionart.svg" },
  { name: "Sancor Seguros", logo: "/logos/sancor.png" },
  { name: "San Cristóbal", logo: "/logos/sancristobal.png" },
  { name: "Swiss Medical", logo: "/logos/swiss.svg" },
  { name: "Experta", logo: "/logos/experta.svg" },
  { name: "Experta ART", logo: "/logos/experta-art.svg" },
  { name: "Holando Seguros", logo: "/logos/holando.png" },
  { name: "Federación Patronal", logo: "/logos/fedpat.png" },
  { name: "Premiar Seguros", logo: "/logos/premiar.png" },
]

export function CompanyLogos() {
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
    <section className="py-10 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <p className="text-[var(--text-600)] text-xs md:text-lg font-medium mb-2">
            Trabajamos con las principales aseguradoras del país
          </p>
          <div className="w-12 h-1 bg-[var(--brand-900)] mx-auto rounded-full" />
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
          {/* First set */}
          {companies.map((company, index) => (
            <div
              key={`first-${index}`}
              className="flex-shrink-0 relative w-36 h-16 grayscale hover:grayscale-0 transition-[filter] duration-300"
            >
              <Image
                src={company.logo}
                alt={`Logo de ${company.name}`}
                fill
                sizes="144px"
                className="object-contain"
              />
            </div>
          ))}
          {/* Duplicate set for seamless loop */}
          {companies.map((company, index) => (
            <div
              key={`second-${index}`}
              className="flex-shrink-0 relative w-36 h-16 grayscale hover:grayscale-0 transition-[filter] duration-300"
            >
              <Image
                src={company.logo}
                alt={`Logo de ${company.name}`}
                fill
                sizes="144px"
                className="object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
