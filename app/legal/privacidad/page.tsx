import type { Metadata } from "next"
import { siteConfig } from "@/lib/site-config"

export const metadata: Metadata = {
  title: `Política de Privacidad | ${siteConfig.name}`,
  description: `Política de privacidad y protección de datos personales de ${siteConfig.name} ${siteConfig.tagline}.`,
}

export default function PrivacidadPage() {
  return (
    <article className="prose prose-slate max-w-none">
      <h1 className="text-3xl md:text-4xl font-bold text-[var(--brand-900)] mb-8">
        Política de Privacidad
      </h1>

      <p className="text-white/60 text-sm mb-8">
        Última actualización: [FECHA - COMPLETAR]
      </p>

      <section className="space-y-6">
        <div>
          <h2 className="text-xl font-semibold text-[var(--brand-800)] mt-8 mb-4">
            1. Introducción
          </h2>
          <p className="text-[var(--text-600)] leading-relaxed">
            En <strong>{siteConfig.legal.razonSocial}</strong> (en adelante, &quot;{siteConfig.name}&quot;), 
            nos comprometemos a proteger la privacidad de nuestros usuarios y clientes. 
            Esta Política de Privacidad describe cómo recopilamos, usamos, almacenamos y 
            protegemos su información personal de acuerdo con la Ley N° 25.326 de Protección 
            de los Datos Personales de la República Argentina.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-[var(--brand-800)] mt-8 mb-4">
            2. Responsable del Tratamiento
          </h2>
          <p className="text-[var(--text-600)] leading-relaxed">
            El responsable del tratamiento de sus datos personales es:
          </p>
          <ul className="list-disc pl-6 mt-3 space-y-1 text-[var(--text-600)]">
            <li><strong>Razón Social:</strong> {siteConfig.legal.razonSocial}</li>
            <li><strong>CUIT:</strong> {siteConfig.legal.cuit}</li>
            <li><strong>Domicilio:</strong> {siteConfig.legal.domicilioLegal}</li>
            <li><strong>Contacto:</strong> {siteConfig.contact.email}</li>
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-[var(--brand-800)] mt-8 mb-4">
            3. Datos que Recopilamos
          </h2>
          <p className="text-[var(--text-600)] leading-relaxed">
            Podemos recopilar los siguientes tipos de información:
          </p>
          <ul className="list-disc pl-6 mt-3 space-y-1 text-[var(--text-600)]">
            <li>Datos de identificación (nombre, apellido, DNI)</li>
            <li>Datos de contacto (email, teléfono, dirección)</li>
            <li>Datos del vehículo u otros bienes a asegurar</li>
            <li>Información financiera necesaria para la contratación</li>
            <li>Datos de navegación y uso del sitio web</li>
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-[var(--brand-800)] mt-8 mb-4">
            4. Finalidad del Tratamiento
          </h2>
          <p className="text-[var(--text-600)] leading-relaxed">
            Sus datos personales serán utilizados para:
          </p>
          <ul className="list-disc pl-6 mt-3 space-y-1 text-[var(--text-600)]">
            <li>Gestionar solicitudes de cotización de seguros</li>
            <li>Procesar la contratación de pólizas</li>
            <li>Brindar atención al cliente y soporte</li>
            <li>Enviar comunicaciones relacionadas con sus pólizas</li>
            <li>Cumplir con obligaciones legales y regulatorias</li>
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-[var(--brand-800)] mt-8 mb-4">
            5. Derechos del Titular
          </h2>
          <p className="text-[var(--text-600)] leading-relaxed">
            Conforme a la Ley N° 25.326, usted tiene derecho a:
          </p>
          <ul className="list-disc pl-6 mt-3 space-y-1 text-[var(--text-600)]">
            <li>Acceder a sus datos personales</li>
            <li>Solicitar la rectificación de datos inexactos</li>
            <li>Solicitar la supresión de sus datos</li>
            <li>Oponerse al tratamiento de sus datos</li>
          </ul>
          <p className="text-[var(--text-600)] leading-relaxed mt-4">
            Para ejercer estos derechos, puede contactarnos a través de{" "}
            <a href={`mailto:${siteConfig.contact.email}`} className="text-[var(--brand-600)] hover:underline">
              {siteConfig.contact.email}
            </a>.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-[var(--brand-800)] mt-8 mb-4">
            6. Seguridad de los Datos
          </h2>
          <p className="text-[var(--text-600)] leading-relaxed">
            Implementamos medidas técnicas y organizativas apropiadas para proteger 
            sus datos personales contra el acceso no autorizado, la alteración, 
            divulgación o destrucción.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-[var(--brand-800)] mt-8 mb-4">
            7. Contacto
          </h2>
          <p className="text-[var(--text-600)] leading-relaxed">
            Si tiene preguntas sobre esta Política de Privacidad o sobre el 
            tratamiento de sus datos personales, puede contactarnos en:
          </p>
          <ul className="list-disc pl-6 mt-3 space-y-1 text-[var(--text-600)]">
            <li><strong>Email:</strong> {siteConfig.contact.email}</li>
            <li><strong>Teléfono:</strong> {siteConfig.contact.telefono}</li>
          </ul>
        </div>

        <div className="mt-12 p-4 bg-[var(--brand-100)] rounded-lg">
          <p className="text-sm text-[var(--text-600)]">
            <strong>Nota:</strong> La DIRECCIÓN NACIONAL DE PROTECCIÓN DE DATOS PERSONALES, 
            órgano de control de la Ley N° 25.326, tiene la atribución de atender las denuncias 
            y reclamos que interpongan quienes resulten afectados en sus derechos por 
            incumplimiento de las normas vigentes en materia de protección de datos personales.
          </p>
        </div>
      </section>
    </article>
  )
}

