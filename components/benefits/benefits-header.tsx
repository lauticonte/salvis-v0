"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Gift, ArrowLeft } from "lucide-react";

export function BenefitsHeader() {
  return (
    <header className="bg-gradient-to-r from-[#002840] via-[#003552] to-[#004264]">
      {/* Navigation */}
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Image
                src="/RGB-Blanco-Completo-SVG.svg"
                alt="Salvis Organización de Seguros"
                width={1695}
                height={672}
                className="h-10 md:h-12 w-auto"
              />
            </Link>
          </div>

          <Link href="/">
            <Button
              variant="ghost"
              size="sm"
              className="text-white/80 hover:text-white hover:bg-white/10"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              <span className="hidden sm:inline">Volver al inicio</span>
            </Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-cyan-400 to-teal-500 rounded-2xl mb-6 shadow-lg">
            <Gift className="h-8 w-8 text-white" />
          </div>

          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Beneficios Exclusivos
          </h1>

          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto">
            Por ser cliente de Salvis, accedés a descuentos y promociones
            especiales en comercios y servicios seleccionados.
          </p>
        </div>
      </div>

      {/* Decorative wave */}
      <div className="h-8 bg-gradient-to-b from-transparent to-gray-50"></div>
    </header>
  );
}
