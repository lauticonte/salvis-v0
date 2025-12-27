"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X, Phone, ChevronRight, MessageCircle, Gift } from "lucide-react";

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen]);

  const handleCloseMenu = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsMobileMenuOpen(false);
      setIsClosing(false);
    }, 300); // Match animation duration
  };

  const navLinks = [
    { href: "#cotizar", label: "Cotizar" },
    { href: "#coberturas", label: "Coberturas" },
  ];

  return (
    <>
      <nav className="absolute top-0 left-0 right-0 z-50">
        <div className="mt-3">
          <div className="container mx-auto px-4 pb-3">
            <div className="flex items-center justify-between h-16 md:h-20">
              {/* Mobile Menu Button - Left on mobile, hidden on desktop */}
              <button
                onClick={() => {
                  if (isMobileMenuOpen) {
                    handleCloseMenu();
                  } else {
                    setIsMobileMenuOpen(true);
                  }
                }}
                className="md:hidden p-2 -ml-2 hover:bg-white/10 rounded-lg transition-colors"
                aria-label="Toggle menu"
                aria-expanded={isMobileMenuOpen}
              >
                {isMobileMenuOpen ? (
                  <X className="h-6 w-6 text-white" />
                ) : (
                  <Menu className="h-6 w-6 text-white" />
                )}
              </button>

              {/* Logo - Right on mobile, left on desktop */}
              <Link href="/" className="order-first">
                <Image
                  src="/RGB-Blanco-Completo-SVG.svg"
                  alt="Salvis Organización de Seguros"
                  width={1695}
                  height={672}
                  className="h-14 md:h-18 w-auto"
                  priority
                  fetchPriority="high"
                />
              </Link>

              {/* Desktop Navigation */}
              <div className="hidden md:flex items-center gap-8">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-white/90 hover:text-white font-medium transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
                
                {/* Benefits Link - Public page */}
                <Link
                  href="/beneficios"
                  className="flex items-center gap-2 text-white/90 hover:text-white font-medium transition-colors"
                >
                  <Gift className="h-4 w-4" />
                  <span>Beneficios</span>
                </Link>

                <a
                  href="https://wa.me/5491122464001?text=Hola,%20quiero%20cotizar%20mi%20seguro%20desde%20la%20web."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-white hover:text-white font-medium transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
          {/* Bottom border - full width */}
          <div className="h-px bg-white/15"></div>
        </div>
      </nav>

      {/* Mobile Menu Overlay & Panel */}
      {isMobileMenuOpen && (
        <>
          {/* Backdrop - Below navbar */}
          <div
            className={`fixed top-[88px] left-0 right-0 bottom-0 bg-black/60 backdrop-blur-sm z-40 md:hidden transition-opacity duration-200 ${
              isClosing ? "animate-out fade-out" : "animate-in fade-in"
            }`}
            onClick={handleCloseMenu}
          />

          {/* Menu Panel - Slide from Right, below navbar */}
          <div
            className={`fixed top-[88px] right-0 bottom-0 w-[60%] max-w-sm z-40 md:hidden transition-transform duration-300 ease-in-out ${
              isClosing
                ? "animate-out slide-out-to-right"
                : "animate-in slide-in-from-right"
            }`}
          >
            <div className="bg-gradient-to-br from-[#002840] via-[#003552] to-[#004264] h-full overflow-auto shadow-2xl">
              <div className="px-6 py-8">
                {/* Navigation Links */}
                <nav className="space-y-1 mb-4">
                  {navLinks.map((link, index) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={handleCloseMenu}
                      className="flex items-center justify-between group py-4 px-4 text-white hover:bg-white/10 rounded-xl transition-all"
                      style={{
                        animationDelay: `${index * 50}ms`,
                      }}
                    >
                      <span className="text-lg font-semibold">{link.label}</span>
                      <ChevronRight className="h-5 w-5 text-white/60 group-hover:text-cyan-300 transition-colors" />
                    </Link>
                  ))}
                </nav>

                {/* Benefits Link */}
                <Link
                  href="/beneficios"
                  onClick={handleCloseMenu}
                  className="flex items-center justify-between group py-4 px-4 text-white bg-gradient-to-r from-cyan-500/20 to-teal-500/20 hover:from-cyan-500/30 hover:to-teal-500/30 rounded-xl transition-all mb-6"
                >
                  <div className="flex items-center gap-3">
                    <Gift className="h-5 w-5 text-cyan-300" />
                    <span className="text-lg font-semibold">Beneficios</span>
                  </div>
                  <ChevronRight className="h-5 w-5 text-cyan-300" />
                </Link>

                {/* Divider */}
                <div className="h-px bg-white/10 mb-6"></div>

                {/* WhatsApp CTA */}
                <a
                  href="https://wa.me/5491122464001?text=Hola,%20quiero%20cotizar%20mi%20seguro%20desde%20la%20web."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 w-full bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-400 hover:to-teal-400 text-white font-bold py-4 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all hover:scale-[1.02] active:scale-[0.98]"
                >
                  <MessageCircle className="h-5 w-5" />
                  <span className="text-base">WhatsApp</span>
                </a>

                {/* Additional Info */}
                <div className="mt-8 text-center">
                  <p className="text-white/70 text-sm">
                    Atención personalizada
                  </p>
                  <p className="text-white/70 text-sm">
                    Lun a Vie · 9:00 - 18:00hs
                  </p>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}
