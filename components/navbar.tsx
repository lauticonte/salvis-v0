"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { IconMenu2, IconX, IconBrandWhatsapp, IconGift, IconFileText, IconShield, IconArrowRight } from "@tabler/icons-react";

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
      document.body.classList.add("mobile-menu-open");
    } else {
      document.body.style.overflow = "unset";
      document.body.classList.remove("mobile-menu-open");
    }
    return () => {
      document.body.style.overflow = "unset";
      document.body.classList.remove("mobile-menu-open");
    };
  }, [isMobileMenuOpen]);

  const handleCloseMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const menuItems = [
    { 
      href: "#cotizar", 
      label: "Cotizar seguro", 
      description: "Compará precios en minutos",
      icon: IconFileText,
      color: "bg-blue-500"
    },
    { 
      href: "#productos", 
      label: "Coberturas", 
      description: "Auto, hogar, vida y más",
      icon: IconShield,
      color: "bg-emerald-500"
    },
    { 
      href: "/beneficios", 
      label: "Beneficios", 
      description: "Descuentos para clientes",
      icon: IconGift,
      color: "bg-amber-500"
    },
  ];

  return (
    <>
      {/* Fixed Header Container */}
      <div className="absolute top-0 left-0 right-0 z-50 md:hidden">
        {/* Header Background - becomes solid when menu is open */}
        <div 
          className={`absolute inset-0 bg-[var(--brand-900)] transition-opacity duration-300 ${
            isMobileMenuOpen ? "opacity-100" : "opacity-0"
          }`}
        />
        
        {/* Header Content */}
        <div className="relative mt-3">
          <div className="container mx-auto px-4 pb-3">
            <div className="flex items-center justify-between h-16">
              {/* Logo */}
              <Link href="/" className="relative z-10">
                <Image
                  src="/RGB-Blanco-Completo-SVG.svg"
                  alt="Salvis Organización de Seguros"
                  width={1695}
                  height={672}
                  className="h-14 w-auto"
                  priority
                  fetchPriority="high"
                />
              </Link>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="relative z-10 w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-all duration-300"
                aria-label="Toggle menu"
                aria-expanded={isMobileMenuOpen}
              >
                <div className="relative w-5 h-5">
                  <IconMenu2 
                    className={`absolute inset-0 h-5 w-5 text-white transition-all duration-300 ease-out ${
                      isMobileMenuOpen ? "opacity-0 rotate-180 scale-0" : "opacity-100 rotate-0 scale-100"
                    }`} 
                  />
                  <IconX 
                    className={`absolute inset-0 h-5 w-5 text-white transition-all duration-300 ease-out ${
                      isMobileMenuOpen ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-180 scale-0"
                    }`} 
                  />
                </div>
              </button>
            </div>
          </div>
          <div className={`h-px transition-colors duration-300 ${isMobileMenuOpen ? "bg-white/10" : "bg-white/15"}`} />
        </div>
      </div>

      {/* Desktop Nav - unchanged */}
      <nav className="absolute top-0 left-0 right-0 z-50 hidden md:block">
        <div className="mt-3">
          <div className="container mx-auto px-4 pb-3">
            <div className="flex items-center justify-between h-20">
              <Link href="/">
                <Image
                  src="/RGB-Blanco-Completo-SVG.svg"
                  alt="Salvis Organización de Seguros"
                  width={1695}
                  height={672}
                  className="h-18 w-auto"
                  priority
                  fetchPriority="high"
                />
              </Link>

              <div className="flex items-center gap-8">
                <Link href="#cotizar" className="text-white/90 hover:text-white font-medium transition-colors">
                  Cotizar
                </Link>
                <Link href="#productos" className="text-white/90 hover:text-white font-medium transition-colors">
                  Coberturas
                </Link>
                <Link href="/beneficios" className="flex items-center gap-2 text-white/90 hover:text-white font-medium transition-colors">
                  <IconGift className="h-4 w-4" />
                  <span>Beneficios</span>
                </Link>
                <a
                  href="https://wa.me/5491122464001?text=Hola,%20quiero%20cotizar%20mi%20seguro%20desde%20la%20web."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-white hover:text-white font-medium transition-colors"
                >
                  <IconBrandWhatsapp className="h-4 w-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
          <div className="h-px bg-white/15" />
        </div>
      </nav>

      {/* Mobile Menu - Slides from under header */}
      <div className="md:hidden">
        {/* Backdrop */}
        <div
          className={`fixed inset-0 z-40 bg-black/50 backdrop-blur-sm transition-opacity duration-500 ease-out ${
            isMobileMenuOpen
              ? "opacity-100 pointer-events-auto"
              : "opacity-0 pointer-events-none"
          }`}
          onClick={handleCloseMenu}
        />

        {/* Menu Container - positioned below header with slight overlap to prevent gap */}
        <div 
          className="fixed top-[86px] left-0 right-0 bottom-0 z-40 overflow-hidden pointer-events-none"
        >
          {/* Sliding Panel - extends 4px above to cover any subpixel gaps */}
          <div
            className={`absolute -top-1 left-0 right-0 bottom-0 bg-[var(--brand-900)] transition-transform duration-500 pointer-events-auto ${
              isMobileMenuOpen 
                ? "translate-y-0 ease-[cubic-bezier(0.32,0.72,0,1)]" 
                : "-translate-y-full ease-[cubic-bezier(0.32,0.72,0,1)]"
            }`}
          >
            {/* Decorative background */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div 
                className={`absolute -top-20 -right-20 w-80 h-80 bg-white/[0.03] rounded-full blur-3xl transition-all duration-700 ${
                  isMobileMenuOpen ? "opacity-100 scale-100" : "opacity-0 scale-75"
                }`}
                style={{ transitionDelay: isMobileMenuOpen ? "200ms" : "0ms" }}
              />
              <div 
                className={`absolute bottom-40 -left-20 w-60 h-60 bg-white/[0.02] rounded-full blur-3xl transition-all duration-700 ${
                  isMobileMenuOpen ? "opacity-100 scale-100" : "opacity-0 scale-75"
                }`}
                style={{ transitionDelay: isMobileMenuOpen ? "300ms" : "0ms" }}
              />
            </div>

            {/* Menu Content */}
            <div className="relative h-full flex flex-col px-5 pt-7 pb-8 overflow-y-auto">
              {/* Menu Items */}
              <div className="flex-1 space-y-3">
                {menuItems.map((item, index) => {
                  const Icon = item.icon;
                  const isExternal = item.href.startsWith("http");
                  const LinkComponent = isExternal ? "a" : Link;
                  
                  return (
                    <LinkComponent
                      key={item.href}
                      href={item.href}
                      onClick={handleCloseMenu}
                      className={`group flex items-center gap-4 p-4 bg-white/5 hover:bg-white/10 rounded-2xl transition-all duration-500 ${
                        isMobileMenuOpen 
                          ? "translate-y-0 opacity-100" 
                          : "-translate-y-4 opacity-0"
                      }`}
                      style={{ 
                        transitionDelay: isMobileMenuOpen ? `${100 + index * 50}ms` : `${(menuItems.length - 1 - index) * 30}ms`,
                      }}
                      {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    >
                      {/* Icon */}
                      <div className={`w-12 h-12 ${item.color} rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-105`}>
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      
                      {/* Text */}
                      <div className="flex-1 min-w-0">
                        <p className="text-white font-semibold text-lg">{item.label}</p>
                        <p className="text-white/50 text-sm">{item.description}</p>
                      </div>
                      
                      {/* Arrow */}
                      <IconArrowRight className="h-5 w-5 text-white/30 group-hover:text-white/60 group-hover:translate-x-1 transition-all duration-300" />
                    </LinkComponent>
                  );
                })}
              </div>

              {/* Bottom Section */}
              <div
                className={`mt-auto space-y-4 transition-all duration-500 ${
                  isMobileMenuOpen ? "translate-y-0 opacity-100" : "-translate-y-4 opacity-0"
                }`}
                style={{ 
                  transitionDelay: isMobileMenuOpen ? "280ms" : "0ms",
                }}
              >
                {/* WhatsApp CTA */}
                <a
                  href="https://wa.me/5491122464001?text=Hola,%20quiero%20cotizar%20mi%20seguro%20desde%20la%20web."
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleCloseMenu}
                  className="flex items-center justify-center gap-3 w-full bg-[#25D366] hover:bg-[#20BD5A] text-white font-semibold py-4 px-6 rounded-2xl transition-all duration-300 active:scale-[0.98]"
                >
                  <IconBrandWhatsapp className="h-6 w-6" />
                  <span className="text-base">Chateá con nosotros</span>
                </a>

                {/* Divider with text */}
                <div className="flex items-center gap-3 py-2">
                  <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
                  <span className="text-white/40 text-xs uppercase tracking-wider font-medium">Contacto</span>
                  <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
                </div>

                {/* Contact Info */}
                <div className="flex items-center justify-between text-sm">
                  <div>
                    <p className="text-white/40 text-xs">Horario de atención</p>
                    <p className="text-white/70">Lun a Vie · 9:00 - 18:00</p>
                  </div>
                  <a 
                    href="tel:+5491122464001" 
                    onClick={handleCloseMenu}
                    className="text-white/70 hover:text-white bg-white/5 hover:bg-white/10 px-4 py-2.5 rounded-xl transition-all duration-300 font-medium"
                  >
                    Llamar
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
