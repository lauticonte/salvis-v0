import { Navbar } from "@/components/navbar"
import { HeroVariantA } from "@/components/hero-variant-a"
// Variants B and C available: hero-variant-b.tsx (full-bleed pattern), hero-variant-c.tsx (testimonial)
import { CompanyLogos } from "@/components/company-logos"
import { Products } from "@/components/products"
import { HowItWorks } from "@/components/how-it-works"
import { Testimonials } from "@/components/testimonials"
import { FAQ } from "@/components/faq"
import { QuoteForm } from "@/components/quote-form"
import { FinalCTA } from "@/components/final-cta"
import { TrustedClients } from "@/components/trusted-clients"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"

export default function Home() {
  return (
    <div className="animate-page-in">
      <Navbar />
      <main>
        <HeroVariantA />
        <Products />
        <CompanyLogos />
        {/* <HowItWorks /> */}
        {/* <Testimonials /> */}
        <FAQ />
        <QuoteForm />
        <FinalCTA />
        <TrustedClients />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  )
}
