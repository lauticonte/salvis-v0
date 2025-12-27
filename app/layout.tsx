import type React from "react"
import type { Metadata } from "next"

import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import { AuthProvider } from "@/components/auth/auth-provider"
import "./globals.css"

import { Inter, Inter as V0_Font_Inter, Geist_Mono as V0_Font_Geist_Mono, Source_Serif_4 as V0_Font_Source_Serif_4 } from 'next/font/google'

// Initialize fonts
const _inter = V0_Font_Inter({ subsets: ['latin'], weight: ["100","200","300","400","500","600","700","800","900"] })
const _geistMono = V0_Font_Geist_Mono({ subsets: ['latin'], weight: ["100","200","300","400","500","600","700","800","900"] })
const _sourceSerif_4 = V0_Font_Source_Serif_4({ subsets: ['latin'], weight: ["200","300","400","500","600","700","800","900"] })

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Seguros en Argentina | Salvis Organización de Seguros",
  description:
    "Cotizá tu seguro en minutos. 10 años conectando personas con las mejores coberturas de múltiples compañías. Atención personalizada por WhatsApp.",
  keywords: "seguros, cotización, auto, hogar, vida, salud, Argentina, Salvis",
  openGraph: {
    title: "Seguros en Argentina | Salvis Organización de Seguros",
    description: "Cotizá tu seguro en minutos. 10 años de experiencia, múltiples compañías, atención personalizada.",
    type: "website",
    locale: "es_AR",
    siteName: "Salvis Organización de Seguros",
  },
  twitter: {
    card: "summary_large_image",
    title: "Seguros en Argentina | Salvis Organización de Seguros",
    description: "Cotizá tu seguro en minutos. 10 años de experiencia.",
  },
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={inter.variable}>
      <head>
        <link rel="icon" href="/logo-icon.png" />
        <Suspense fallback={null}>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "InsuranceAgency",
                name: "Salvis Organización de Seguros",
                logo: "/logo-complete.png",
                url: typeof window !== "undefined" ? window.location.origin : "",
                telephone: "+54XXXXXXXXXX",
                areaServed: {
                  "@type": "Country",
                  name: "Argentina",
                },
                description:
                  "Organización de seguros con 10 años de experiencia, conectando personas con las mejores coberturas de múltiples compañías.",
              }),
            }}
          />
        </Suspense>
      </head>
      <body className="font-sans antialiased">
        <AuthProvider>
          {children}
        </AuthProvider>
        <Analytics />
      </body>
    </html>
  )
}
