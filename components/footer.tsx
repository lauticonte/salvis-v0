import Image from "next/image"
import Link from "next/link"
import { IconMail, IconBrandWhatsapp, IconMapPin, IconBrandFacebook, IconBrandInstagram, IconBrandLinkedin } from "@tabler/icons-react"

export function Footer() {
  return (
    <footer className="bg-[var(--text-900)] text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <Image src="/logo-white.png" alt="Salvis" width={180} height={50} className="h-12 w-auto mb-4" />
            <p className="text-white/80 text-sm leading-relaxed">
              10 años conectando personas con las mejores coberturas de seguros en Argentina.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Contacto</h3>
            <div className="space-y-3 text-sm">
              <a
                href="mailto:contacto@salvis.com"
                className="flex items-center gap-2 text-white/80 hover:text-white transition-colors"
              >
                <IconMail className="h-4 w-4" />
                contacto@salvis.com
              </a>
              <a
                href="https://wa.me/5491122464001"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-white/80 hover:text-white transition-colors"
              >
                <IconBrandWhatsapp className="h-4 w-4" />
                +54 9 11 2246-4001
              </a>
              <div className="flex items-center gap-2 text-white/80">
                <IconMapPin className="h-4 w-4" />
                Argentina
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Enlaces</h3>
            <div className="space-y-2 text-sm">
              <Link href="#coberturas" className="block text-white/80 hover:text-white transition-colors">
                Coberturas
              </Link>
              {/* <Link href="#como-funciona" className="block text-white/80 hover:text-white transition-colors">
                Cómo funciona
              </Link> */}
              {/* <Link href="#opiniones" className="block text-white/80 hover:text-white transition-colors">
                Opiniones
              </Link> */}
              <Link href="#cotizar" className="block text-white/80 hover:text-white transition-colors">
                Cotizar
              </Link>
            </div>
          </div>

          {/* Legal & Social */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Legal</h3>
            <div className="space-y-2 text-sm mb-6">
              <Link href="#" className="block text-white/80 hover:text-white transition-colors">
                Política de Privacidad
              </Link>
              <Link href="#" className="block text-white/80 hover:text-white transition-colors">
                Términos y Condiciones
              </Link>
              <Link href="#" className="block text-white/80 hover:text-white transition-colors">
                Defensa del Consumidor
              </Link>
            </div>

            <h3 className="font-semibold text-lg mb-4">Redes Sociales</h3>
            <div className="flex gap-4">
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/80 hover:text-white transition-colors"
                aria-label="Facebook"
              >
                <IconBrandFacebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/80 hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <IconBrandInstagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/80 hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <IconBrandLinkedin className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/20 pt-8 text-center text-sm text-white/60">
          <p>© {new Date().getFullYear()} Salvis Organización de Seguros. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
