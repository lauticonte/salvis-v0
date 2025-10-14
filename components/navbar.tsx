"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Menu, X, Phone } from "lucide-react"

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navLinks = [
    { href: "#cotizar", label: "Cotizar" },
    { href: "#coberturas", label: "Coberturas" },
    { href: "#como-funciona", label: "Cómo funciona" },
    { href: "#opiniones", label: "Opiniones" },
  ]

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white shadow-md" : "bg-white/95 backdrop-blur-sm"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <Image
              src="/logo-complete.png"
              alt="Salvis Organización de Seguros"
              width={160}
              height={45}
              className="h-9 md:h-10 w-auto"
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
                className="text-[var(--text-900)] hover:text-[var(--brand-900)] font-medium transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <a
              href="https://wa.me/54XXXXXXXXXX?text=Hola,%20quiero%20cotizar%20mi%20seguro%20desde%20la%20web."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-[var(--brand-900)] hover:text-[var(--brand-700)] font-medium transition-colors"
            >
              <Phone className="h-4 w-4" />
              <span>WhatsApp</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-[var(--text-900)] hover:text-[var(--brand-900)]"
            aria-label="Toggle menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-[var(--brand-200)]">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-[var(--text-900)] hover:text-[var(--brand-900)] font-medium py-2"
                >
                  {link.label}
                </Link>
              ))}
              <a
                href="https://wa.me/54XXXXXXXXXX?text=Hola,%20quiero%20cotizar%20mi%20seguro%20desde%20la%20web."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[var(--brand-900)] hover:text-[var(--brand-700)] font-medium py-2"
              >
                <Phone className="h-4 w-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
