"use client"

import { useEffect, useRef } from "react"

export function CompanyLogos() {
  const companies = [
    "Allianz",
    "Zurich",
    "Sancor Seguros",
    "La Caja",
    "Federación Patronal",
    "Mercantil Andina",
    "Río Uruguay",
    "Berkley",
    "Galicia Seguros",
    "San Cristóbal",
    "Provincia Seguros",
    "Mapfre",
  ]

  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const scrollContainer = scrollRef.current
    if (!scrollContainer) return

    let scrollAmount = 0
    const scrollSpeed = 0.5

    const scroll = () => {
      scrollAmount += scrollSpeed
      if (scrollContainer) {
        scrollContainer.scrollLeft = scrollAmount

        // Reset when reaching the end
        if (scrollAmount >= scrollContainer.scrollWidth / 2) {
          scrollAmount = 0
        }
      }
    }

    const intervalId = setInterval(scroll, 20)

    return () => clearInterval(intervalId)
  }, [])

  return (
    <section className="py-16 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <p className="text-[var(--text-600)] text-base md:text-lg font-medium mb-2">
            Trabajamos con las principales aseguradoras del país
          </p>
          <div className="w-20 h-1 bg-[var(--brand-900)] mx-auto rounded-full" />
        </div>

        <div ref={scrollRef} className="flex gap-8 overflow-x-hidden" style={{ scrollBehavior: "auto" }}>
          {/* Duplicate companies array for seamless loop */}
          {[...companies, ...companies].map((company, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-40 h-24 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center border border-gray-100 hover:border-[var(--brand-300)] group"
            >
              <div className="text-[var(--text-700)] font-semibold text-sm text-center px-4 group-hover:text-[var(--brand-900)] transition-colors">
                {company}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
