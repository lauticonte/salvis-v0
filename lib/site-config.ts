/**
 * Configuración centralizada del sitio
 * Completar con datos reales antes de deploy a producción
 */

export const siteConfig = {
  // Datos comerciales
  name: "Salvis",
  tagline: "Organización de Seguros",
  description: "10 años conectando personas con las mejores coberturas de seguros en Argentina.",
  
  // Datos legales/societarios (COMPLETAR)
  legal: {
    razonSocial: "[RAZÓN SOCIAL - COMPLETAR]",
    cuit: "[XX-XXXXXXXX-X]",
    domicilioLegal: "[DOMICILIO LEGAL - COMPLETAR]",
    matriculaSSN: "[MATRÍCULA SSN - COMPLETAR]",
    tipoEntidad: "Productores Asesores\n de Seguros",
  },

  // Servicio de Atención al Asegurado (SAA) - (COMPLETAR)
  saa: {
    responsable: {
      nombre: "[NOMBRE RESPONSABLE - COMPLETAR]",
      cargo: "Responsable SAA",
    },
    suplente: {
      nombre: "[NOMBRE SUPLENTE - COMPLETAR]",
      cargo: "Suplente SAA",
    },
    contacto: {
      telefono: "+54 9 11 2246-4001",
      email: "atencion@salvis.ar",
      // Alternativa: link a formulario interno
      // formularioUrl: "/reclamos",
    },
    leyendaSSN:
      "En caso de reclamo ante el intermediario no resuelto o desestimado, podrá comunicarse con la Superintendencia de Seguros de la Nación.",
    urlSSN: "https://www.argentina.gob.ar/ssn",
  },

  // Contacto general
  contact: {
    email: "administracion@salvis.ar",
    whatsapp: {
      number: "5491122464001",
      display: "+54 9 11 2246-4001",
      defaultMessage: "Hola, quiero cotizar mi seguro desde la web.",
    },
    telefono: "+54 9 11 2246-4001",
    direccion: "Argentina",
    horario: "Lun a Vie · 9:00 - 18:00",
  },

  // Redes sociales (COMPLETAR con URLs reales)
  social: {
    facebook: "https://facebook.com/salvis.seguros", // placeholder
    instagram: "https://instagram.com/salvis.seguros", // placeholder
    linkedin: "https://linkedin.com/company/salvis-seguros", // placeholder
  },

  // Links legales internos
  legalLinks: {
    privacidad: "/legal/privacidad",
    terminos: "/legal/terminos",
    defensaConsumidor: "/legal/defensa-del-consumidor",
  },

  // Navegación del footer
  footerNav: {
    enlaces: [
      { label: "Coberturas", href: "#productos" },
      { label: "Cotizar", href: "#cotizar" },
      { label: "Beneficios", href: "/beneficios" },
    ],
    legal: [
      { label: "Política de Privacidad", href: "/legal/privacidad" },
      { label: "Términos y Condiciones", href: "/legal/terminos" },
      { label: "Defensa del Consumidor", href: "https://www.argentina.gob.ar/economia/industria-y-comercio/defensadelconsumidor", external: true },
    ],
  },
} as const

export type SiteConfig = typeof siteConfig

