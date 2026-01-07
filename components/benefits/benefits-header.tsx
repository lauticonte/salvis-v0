"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { IconArrowLeft, IconGift } from "@tabler/icons-react";

export function BenefitsHeader() {
  return (
    <header className="relative bg-[var(--brand-900)] overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-white rounded-full translate-y-1/2 -translate-x-1/2" />
      </div>

      {/* Navigation */}
      <nav className="container mx-auto px-4 py-4 relative z-10">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center">
            <Image
              src="/RGB-Blanco-Completo-SVG.svg"
              alt="Salvis"
              width={1695}
              height={672}
              className="h-9 md:h-11 w-auto"
            />
          </Link>

          <Link href="/">
            <Button
              variant="ghost"
              size="sm"
              className="text-white/70 hover:text-white hover:bg-white/10 gap-2"
            >
              <IconArrowLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Volver al inicio</span>
            </Button>
          </Link>
        </div>
      </nav>

      {/* Header Content */}
      <div className="container mx-auto px-4 py-10 md:py-14 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6 border border-white/10">
            <IconGift className="h-4 w-4 text-[var(--brand-100)]" />
            <span className="text-sm font-medium text-white/90">
              Incluido en tu póliza
            </span>
          </div>
          
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Beneficios para clientes
          </h1>
          
          <p className="text-base md:text-lg text-white/70 max-w-xl mx-auto leading-relaxed">
            Descuentos en comercios adheridos. Activación inmediata, sin trámites adicionales.
          </p>
        </div>
      </div>
    </header>
  );
}
