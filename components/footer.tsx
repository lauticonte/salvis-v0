import Image from "next/image"
import Link from "next/link"
import {
  IconMail,
  IconBrandWhatsapp,
  IconMapPin,
  IconBrandFacebook,
  IconBrandInstagram,
  IconBrandLinkedin,
  IconPhone,
  IconShieldCheck,
  IconId,
  IconExternalLink,
} from "@tabler/icons-react"
import { siteConfig } from "@/lib/site-config"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer role="contentinfo" className="relative bg-[var(--brand-900)] text-white overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-white/[0.02] rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-white/[0.015] rounded-full blur-3xl" />
      </div>

      <div className="relative container mx-auto px-4">
        {/* Main Footer Content */}
        <div className="pt-12 md:pt-16 pb-10 md:pb-12">
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-12 gap-x-2 gap-y-10 md:gap-10 lg:gap-8">
            {/* Brand + Description */}
            <div className="col-span-2 md:col-span-2 lg:col-span-4">
              <Image
                src="/logo-white.png"
                alt={`${siteConfig.name} ${siteConfig.tagline}`}
                width={180}
                height={50}
                className="h-12 w-auto mb-5"
              />
              <p className="text-white/70 text-sm leading-relaxed max-w-xs">
                {siteConfig.description}
              </p>

              {/* Social Links */}
              <div className="flex gap-3 mt-6">
                <a
                  href={siteConfig.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/60 hover:text-white transition-all focus:outline-none focus:ring-2 focus:ring-white/30"
                  aria-label="Facebook"
                >
                  <IconBrandFacebook className="h-5 w-5" />
                </a>
                <a
                  href={siteConfig.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/60 hover:text-white transition-all focus:outline-none focus:ring-2 focus:ring-white/30"
                  aria-label="Instagram"
                >
                  <IconBrandInstagram className="h-5 w-5" />
                </a>
                <a
                  href={siteConfig.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/60 hover:text-white transition-all focus:outline-none focus:ring-2 focus:ring-white/30"
                  aria-label="LinkedIn"
                >
                  <IconBrandLinkedin className="h-5 w-5" />
                </a>
              </div>
            </div>

            {/* Contact */}
            <div className="col-span-2 md:col-span-1 lg:col-span-3">
              <h3 className="font-semibold text-sm uppercase tracking-wider text-white/90 mb-3">
                Contacto
              </h3>
              <div className="space-y-3.5 text-sm">
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="flex items-center gap-2.5 text-white/70 hover:text-white transition-colors group rounded focus:outline-none focus:ring-2 focus:ring-white/40 focus:ring-offset-2 focus:ring-offset-[var(--brand-900)]"
                >
                  <IconMail className="h-4 w-4 text-white/50 group-hover:text-white/80 flex-shrink-0" aria-hidden="true" />
                  <span className="break-all">{siteConfig.contact.email}</span>
                </a>
                <a
                  href={`https://wa.me/${siteConfig.contact.whatsapp.number}?text=${encodeURIComponent(siteConfig.contact.whatsapp.defaultMessage)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-white/70 hover:text-white transition-colors group rounded focus:outline-none focus:ring-2 focus:ring-white/40 focus:ring-offset-2 focus:ring-offset-[var(--brand-900)]"
                  aria-label={`Contactar por WhatsApp al ${siteConfig.contact.whatsapp.display}`}
                >
                  <IconBrandWhatsapp className="h-4 w-4 text-white/50 group-hover:text-white/80 flex-shrink-0" aria-hidden="true" />
                  <span>{siteConfig.contact.whatsapp.display}</span>
                </a>
                <div className="flex items-center gap-2.5 text-white/60">
                  <IconMapPin className="h-4 w-4 text-white/40 flex-shrink-0" />
                  <span>{siteConfig.contact.direccion}</span>
                </div>
              </div>
            </div>

            {/* Enlaces */}
            <div className="col-span-1 lg:col-span-2 max-w-[120px] md:max-w-none">
              <h3 className="font-semibold text-sm uppercase tracking-wider text-white/90 mb-3">
                Links útiles
              </h3>
              <nav aria-label="Enlaces rápidos">
                <ul className="space-y-3 text-sm">
                  {siteConfig.footerNav.enlaces.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="inline-block text-white/70 hover:text-white transition-colors rounded focus:outline-none focus:ring-2 focus:ring-white/40 focus:ring-offset-2 focus:ring-offset-[var(--brand-900)]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            {/* Legal */}
            <div className="col-span-1 lg:col-span-2">
              <h3 className="font-semibold text-sm uppercase tracking-wider text-white/90 mb-3">
                Legal
              </h3>
              <nav aria-label="Enlaces legales">
                <ul className="space-y-3 text-sm">
                  {siteConfig.footerNav.legal.map((link) => (
                    <li key={link.href}>
                      {'external' in link && link.external ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-white/70 hover:text-white transition-colors rounded focus:outline-none focus:ring-2 focus:ring-white/40 focus:ring-offset-2 focus:ring-offset-[var(--brand-900)]"
                        >
                          {link.label.split(' ').slice(0, -1).join(' ')}{' '}
                          <span className="whitespace-nowrap">
                            {link.label.split(' ').slice(-1)[0]}
                            <IconExternalLink className="h-3 w-3 inline-block ml-1 relative -top-px" />
                          </span>
                        </a>
                      ) : (
                        <Link
                          href={link.href}
                          className="inline-block text-white/70 hover:text-white transition-colors rounded focus:outline-none focus:ring-2 focus:ring-white/40 focus:ring-offset-2 focus:ring-offset-[var(--brand-900)]"
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

          </div>
        </div>

        {/* Separator */}
        <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        {/* Legal/Regulatory Info Bar */}
        <div className="py-8 md:py-10">
          <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 md:gap-10 lg:gap-8">
            {/* Datos legales */}
            <div className="col-span-1 md:col-span-1 lg:col-span-4 space-y-3">
              <div className="flex items-start gap-2 text-white/90 text-sm font-semibold uppercase tracking-wider mb-4">
                <IconId className="h-4 w-4 text-white/60 flex-shrink-0 mt-0.5" />
                <span className="whitespace-pre-line">{siteConfig.legal.tipoEntidad}</span>
              </div>
              <div className="text-xs text-white/60 leading-relaxed space-y-2">
                <p className="flex flex-col sm:flex-row sm:items-start gap-1">
                  <span className="text-white/40 font-medium min-w-[100px] sm:min-w-[110px]">Razón Social:</span>
                  <span className="flex-1">{siteConfig.legal.razonSocial}</span>
                </p>
                <p className="flex flex-col sm:flex-row sm:items-start gap-1">
                  <span className="text-white/40 font-medium min-w-[100px] sm:min-w-[110px]">CUIT:</span>
                  <span className="flex-1">{siteConfig.legal.cuit}</span>
                </p>
                <p className="flex flex-col sm:flex-row sm:items-start gap-1">
                  <span className="text-white/40 font-medium min-w-[100px] sm:min-w-[110px]">Matrícula SSN:</span>
                  <span className="flex-1">{siteConfig.legal.matriculaSSN}</span>
                </p>
                <p className="text-white/50 pt-1">
                  {siteConfig.legal.domicilioLegal}
                </p>
              </div>
            </div>

            {/* Separador vertical izquierdo - entre columna 1 y 2 (solo desktop) */}
            <div className="hidden lg:block absolute left-1/4 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/8 to-transparent -translate-x-1/2" />

            {/* Separador horizontal en mobile - después de Datos legales */}
            <div className="md:hidden h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent col-span-1" />

            {/* Atención al Asegurado - EN EL MEDIO */}
            <div className="col-span-1 md:col-span-1 lg:col-span-4 space-y-3">
              <h3 className="font-semibold text-sm uppercase tracking-wider text-white/90 mb-4 flex items-start gap-2">
                <IconShieldCheck className="h-4 w-4 text-white/60 mt-0.5 flex-shrink-0" />
                <span className="whitespace-pre-line">Servicio de Atención <br /> al Asegurado</span>
              </h3>
              <div className="space-y-3 text-sm text-white/70">
                <div>
                  <p className="text-white/50 text-xs mb-0.5">Responsable</p>
                  <p className="text-white/80">{siteConfig.saa.responsable.nombre}</p>
                </div>
                <div>
                  <p className="text-white/50 text-xs mb-0.5">Suplente</p>
                  <p className="text-white/80">{siteConfig.saa.suplente.nombre}</p>
                </div>
                <a
                  href={`mailto:${siteConfig.saa.contacto.email}`}
                  className="flex items-center gap-2 text-white/70 hover:text-white transition-colors rounded focus:outline-none focus:ring-2 focus:ring-white/40 focus:ring-offset-2 focus:ring-offset-[var(--brand-900)]"
                >
                  <IconMail className="h-4 w-4 text-white/50 flex-shrink-0" aria-hidden="true" />
                  <span className="break-all">{siteConfig.saa.contacto.email}</span>
                </a>
                <a
                  href={`tel:${siteConfig.saa.contacto.telefono.replace(/\s/g, "")}`}
                  className="flex items-center gap-2 text-white/70 hover:text-white transition-colors rounded focus:outline-none focus:ring-2 focus:ring-white/40 focus:ring-offset-2 focus:ring-offset-[var(--brand-900)]"
                  aria-label={`Llamar al ${siteConfig.saa.contacto.telefono}`}
                >
                  <IconPhone className="h-4 w-4 text-white/50 flex-shrink-0" aria-hidden="true" />
                  <span>{siteConfig.saa.contacto.telefono}</span>
                </a>
              </div>
            </div>

            {/* Separador vertical derecho - entre columna 2 y 3 (solo desktop) */}
            <div className="hidden lg:block absolute left-6/10 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/8 to-transparent -translate-x-1/2" />

            {/* Separador horizontal en mobile - después de Atención al Asegurado */}
            <div className="md:hidden h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent col-span-1" />

            {/* Leyenda SSN - Derecha */}
            <div className="col-span-1 md:col-span-1 lg:col-span-3 space-y-3">
              <a
                href={siteConfig.saa.urlSSN}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded focus:outline-none focus:ring-2 focus:ring-white/40 focus:ring-offset-2 focus:ring-offset-[var(--brand-900)]"
                aria-label="Superintendencia de Seguros de la Nación (abre en nueva pestaña)"
              >
                <Image
                  src="/logos/ssn_horizontal_web_1.png"
                  alt="Superintendencia de Seguros de la Nación"
                  width={638}
                  height={80}
                  className="h-8 md:h-10 w-auto opacity-90 hover:opacity-100 transition-opacity"
                />
              </a>
              <p className="text-xs text-white/60 leading-relaxed text-justify">
                {siteConfig.saa.leyendaSSN}{" "}
                <a
                  href={siteConfig.saa.urlSSN}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-white/80 hover:text-white underline underline-offset-2 transition-colors rounded focus:outline-none focus:ring-2 focus:ring-white/40 focus:ring-offset-1 focus:ring-offset-[var(--brand-900)]"
                >
                  www.argentina.gob.ar/ssn
                  <IconExternalLink className="h-3 w-3 flex-shrink-0" aria-hidden="true" />
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Separator */}
        <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        {/* Bottom Bar */}
        <div className="py-8 flex flex-col sm:flex-row items-center justify-center gap-4 text-xs text-white/50 text-center sm:text-left border-t border-white/5">
          <p className="text-white/60">
            ©Copyright {currentYear}, <a href="https://www.contelautaro.com.ar/" target="_blank" rel="noopener noreferrer" style={{ fontFamily: "'MBF Atom', sans-serif", fontWeight: 'bold' }} className="hover:text-[#624ad9] transition-colors">conte</a>. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
