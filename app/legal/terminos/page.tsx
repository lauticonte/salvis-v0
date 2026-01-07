import type { Metadata } from "next"
import { siteConfig } from "@/lib/site-config"

export const metadata: Metadata = {
  title: `Términos y Condiciones | ${siteConfig.name}`,
  description: `Términos y condiciones de uso del sitio web de ${siteConfig.name} ${siteConfig.tagline}.`,
}

export default function TerminosPage() {
  return (
    <article className="prose prose-slate max-w-none">
      <h1 className="text-3xl md:text-4xl font-bold text-[var(--brand-900)] mb-8">
        Términos y Condiciones
      </h1>

      <p className="text-white/60 text-sm mb-8">
        Última actualización: [FECHA - COMPLETAR]
      </p>

      <section className="space-y-6">
        <div>
          <h2 className="text-xl font-semibold text-[var(--brand-800)] mt-8 mb-4">
            1. Aceptación de los Términos
          </h2>
          <p className="text-[var(--text-600)] leading-relaxed">
            Al acceder y utilizar el sitio web de <strong>{siteConfig.name}</strong> 
            ({siteConfig.legal.razonSocial}), usted acepta estar sujeto a estos 
            Términos y Condiciones. Si no está de acuerdo con alguna parte de estos 
            términos, le solicitamos que no utilice nuestro sitio.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-[var(--brand-800)] mt-8 mb-4">
            2. Descripción del Servicio
          </h2>
          <p className="text-[var(--text-600)] leading-relaxed">
            {siteConfig.name} es un {siteConfig.legal.tipoEntidad} debidamente 
            inscripto ante la Superintendencia de Seguros de la Nación bajo la 
            matrícula N° {siteConfig.legal.matriculaSSN}. A través de este sitio 
            web, ofrecemos servicios de asesoramiento, cotización e intermediación 
            en la contratación de seguros.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-[var(--brand-800)] mt-8 mb-4">
            3. Uso del Sitio
          </h2>
          <p className="text-[var(--text-600)] leading-relaxed">
            Usted se compromete a:
          </p>
          <ul className="list-disc pl-6 mt-3 space-y-1 text-[var(--text-600)]">
            <li>Proporcionar información veraz, completa y actualizada</li>
            <li>No utilizar el sitio para fines ilegales o no autorizados</li>
            <li>No intentar acceder a áreas restringidas del sitio</li>
            <li>No realizar acciones que puedan dañar o sobrecargar la infraestructura</li>
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-[var(--brand-800)] mt-8 mb-4">
            4. Cotizaciones
          </h2>
          <p className="text-[var(--text-600)] leading-relaxed">
            Las cotizaciones proporcionadas a través de este sitio tienen carácter 
            informativo y están sujetas a la verificación de los datos suministrados 
            y a la aceptación por parte de las compañías aseguradoras. Los valores 
            pueden variar según la evaluación de riesgo de cada aseguradora.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-[var(--brand-800)] mt-8 mb-4">
            5. Contratación de Seguros
          </h2>
          <p className="text-[var(--text-600)] leading-relaxed">
            La contratación efectiva de una póliza de seguro se perfecciona 
            únicamente con la aceptación formal por parte de la compañía 
            aseguradora y el pago correspondiente. {siteConfig.name} actúa 
            como intermediario y no como asegurador.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-[var(--brand-800)] mt-8 mb-4">
            6. Propiedad Intelectual
          </h2>
          <p className="text-[var(--text-600)] leading-relaxed">
            Todo el contenido del sitio web, incluyendo textos, gráficos, logos, 
            imágenes y software, es propiedad de {siteConfig.name} o de sus 
            licenciantes y está protegido por las leyes de propiedad intelectual 
            de la República Argentina.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-[var(--brand-800)] mt-8 mb-4">
            7. Limitación de Responsabilidad
          </h2>
          <p className="text-[var(--text-600)] leading-relaxed">
            {siteConfig.name} no será responsable por:
          </p>
          <ul className="list-disc pl-6 mt-3 space-y-1 text-[var(--text-600)]">
            <li>Interrupciones temporales del servicio</li>
            <li>Errores u omisiones en la información proporcionada</li>
            <li>Daños derivados del uso del sitio web</li>
            <li>Decisiones tomadas basándose en la información del sitio</li>
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-[var(--brand-800)] mt-8 mb-4">
            8. Modificaciones
          </h2>
          <p className="text-[var(--text-600)] leading-relaxed">
            Nos reservamos el derecho de modificar estos Términos y Condiciones 
            en cualquier momento. Las modificaciones entrarán en vigor desde su 
            publicación en el sitio web.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-[var(--brand-800)] mt-8 mb-4">
            9. Ley Aplicable y Jurisdicción
          </h2>
          <p className="text-[var(--text-600)] leading-relaxed">
            Estos Términos y Condiciones se rigen por las leyes de la República 
            Argentina. Cualquier controversia será sometida a la jurisdicción de 
            los tribunales ordinarios de la Ciudad Autónoma de Buenos Aires.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-[var(--brand-800)] mt-8 mb-4">
            10. Contacto
          </h2>
          <p className="text-[var(--text-600)] leading-relaxed">
            Para consultas sobre estos Términos y Condiciones:
          </p>
          <ul className="list-disc pl-6 mt-3 space-y-1 text-[var(--text-600)]">
            <li><strong>Email:</strong> {siteConfig.contact.email}</li>
            <li><strong>Teléfono:</strong> {siteConfig.contact.telefono}</li>
            <li><strong>Dirección:</strong> {siteConfig.legal.domicilioLegal}</li>
          </ul>
        </div>
      </section>
    </article>
  )
}

