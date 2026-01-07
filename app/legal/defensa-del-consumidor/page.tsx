import type { Metadata } from "next"
import { siteConfig } from "@/lib/site-config"
import { IconExternalLink, IconShieldCheck, IconPhone, IconMail, IconMapPin } from "@tabler/icons-react"
import Link from "next/link"

export const metadata: Metadata = {
  title: `Defensa del Consumidor | ${siteConfig.name}`,
  description: `Información sobre defensa del consumidor y cómo realizar reclamos en ${siteConfig.name} ${siteConfig.tagline}.`,
}

export default function DefensaConsumidorPage() {
  return (
    <article className="prose prose-slate max-w-none">
      <h1 className="text-3xl md:text-4xl font-bold text-[var(--brand-900)] mb-8">
        Defensa del Consumidor
      </h1>

      <section className="space-y-6">
        <div>
          <h2 className="text-xl font-semibold text-[var(--brand-800)] mt-8 mb-4">
            Tus Derechos como Consumidor
          </h2>
          <p className="text-[var(--text-600)] leading-relaxed">
            En <strong>{siteConfig.name}</strong> estamos comprometidos con la transparencia 
            y el respeto de tus derechos como consumidor. La Ley N° 24.240 de Defensa del 
            Consumidor te protege y garantiza tus derechos en las relaciones de consumo.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-[var(--brand-800)] mt-8 mb-4">
            ¿Cómo realizar un reclamo?
          </h2>
          <p className="text-[var(--text-600)] leading-relaxed mb-4">
            Si tenés algún inconveniente con nuestros servicios, te recomendamos seguir estos pasos:
          </p>
          <ol className="list-decimal pl-6 mt-3 space-y-3 text-[var(--text-600)]">
            <li>
              <strong>Contactanos directamente:</strong> Primero, intentá resolver el problema 
              comunicándote con nuestro equipo a través de los canales de contacto.
            </li>
            <li>
              <strong>Servicio de Atención al Asegurado:</strong> Si no obtenés una respuesta 
              satisfactoria, podés contactar a nuestro Servicio de Atención al Asegurado.
            </li>
            <li>
              <strong>Superintendencia de Seguros de la Nación:</strong> Para reclamos no 
              resueltos relacionados con seguros, podés acudir a la SSN.
            </li>
            <li>
              <strong>Defensa del Consumidor:</strong> Podés iniciar un reclamo ante la 
              Dirección Nacional de Defensa del Consumidor.
            </li>
          </ol>
        </div>

        {/* Card de contacto del SAA */}
        <div className="mt-8 p-6 bg-[var(--brand-100)] rounded-xl border border-[var(--brand-200)]">
          <div className="flex items-center gap-2 mb-4">
            <IconShieldCheck className="h-5 w-5 text-[var(--brand-600)]" />
            <h3 className="text-lg font-semibold text-[var(--brand-800)] m-0">
              Servicio de Atención al Asegurado
            </h3>
          </div>
          <div className="grid sm:grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-[var(--text-600)] m-0">
                <span className="text-[var(--brand-600)] font-medium">Responsable:</span><br />
                {siteConfig.saa.responsable.nombre}
              </p>
            </div>
            <div>
              <p className="text-[var(--text-600)] m-0">
                <span className="text-[var(--brand-600)] font-medium">Suplente:</span><br />
                {siteConfig.saa.suplente.nombre}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <IconMail className="h-4 w-4 text-[var(--brand-500)]" />
              <a 
                href={`mailto:${siteConfig.saa.contacto.email}`}
                className="text-[var(--brand-600)] hover:underline no-underline"
              >
                {siteConfig.saa.contacto.email}
              </a>
            </div>
            <div className="flex items-center gap-2">
              <IconPhone className="h-4 w-4 text-[var(--brand-500)]" />
              <a 
                href={`tel:${siteConfig.saa.contacto.telefono.replace(/\s/g, "")}`}
                className="text-[var(--brand-600)] hover:underline no-underline"
              >
                {siteConfig.saa.contacto.telefono}
              </a>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-[var(--brand-800)] mt-8 mb-4">
            Organismos de Defensa del Consumidor
          </h2>
          <p className="text-[var(--text-600)] leading-relaxed mb-4">
            Si necesitás realizar un reclamo formal, podés dirigirte a:
          </p>
          
          {/* Link destacado a Defensa del Consumidor */}
          <a
            href="https://www.argentina.gob.ar/economia/industria-y-comercio/defensadelconsumidor"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between p-5 bg-gradient-to-r from-[var(--brand-900)] to-[var(--brand-700)] rounded-xl text-white no-underline hover:shadow-lg transition-all duration-300"
          >
            <div>
              <p className="font-semibold text-lg m-0 mb-1">
                Dirección Nacional de Defensa del Consumidor
              </p>
              <p className="text-white/70 text-sm m-0">
                Ministerio de Economía - República Argentina
              </p>
            </div>
            <IconExternalLink className="h-6 w-6 text-white/60 group-hover:text-white transition-colors flex-shrink-0" />
          </a>
          
          <div className="mt-6 space-y-4">
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="font-medium text-[var(--brand-800)] m-0 mb-2">
                Servicio de Asistencia al Consumidor (SAC)
              </p>
              <div className="flex items-center gap-2 text-[var(--text-600)]">
                <IconPhone className="h-4 w-4" />
                <span>(54-11) 3910-1010 - Chatbot TINA</span>
              </div>
            </div>
            
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="font-medium text-[var(--brand-800)] m-0 mb-2">
                Dirección Nacional de Defensa del Consumidor
              </p>
              <div className="flex items-center gap-2 text-[var(--text-600)] mb-1">
                <IconMapPin className="h-4 w-4 flex-shrink-0" />
                <span>Av. Julio A. Roca 651, Piso 4° - C.A.B.A.</span>
              </div>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-[var(--brand-800)] mt-8 mb-4">
            Superintendencia de Seguros de la Nación
          </h2>
          <p className="text-[var(--text-600)] leading-relaxed">
            {siteConfig.saa.leyendaSSN}
          </p>
          <a
            href={siteConfig.saa.urlSSN}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-3 text-[var(--brand-600)] hover:underline"
          >
            www.argentina.gob.ar/ssn
            <IconExternalLink className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-12 p-4 bg-[var(--brand-100)] rounded-lg">
          <p className="text-sm text-[var(--text-600)] m-0">
            <strong>Importante:</strong> Antes de realizar un reclamo ante los organismos 
            de defensa del consumidor, te recomendamos contactarnos para intentar resolver 
            el inconveniente de manera directa. Nuestro compromiso es brindarte la mejor 
            atención y solución a tus consultas.
          </p>
        </div>
      </section>
    </article>
  )
}

