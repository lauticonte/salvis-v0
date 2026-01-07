import { createClient } from "@/lib/supabase/server";
import { BenefitsGrid } from "@/components/benefits/benefits-grid";
import { BenefitsHeader } from "@/components/benefits/benefits-header";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Beneficios | Salvis Organización de Seguros",
  description:
    "Descuentos en comercios adheridos para clientes con póliza activa.",
};

export default async function BeneficiosPage() {
  const supabase = await createClient();

  const { data: benefits } = await supabase
    .from("benefits")
    .select("*")
    .eq("is_active", true)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

  return (
    <div className="min-h-screen bg-gray-50 animate-page-in">
      <BenefitsHeader />

      <main className="container mx-auto px-4 py-8 md:py-12">
        <BenefitsGrid benefits={benefits || []} />
      </main>
      
      {/* Footer note */}
      <footer className="container mx-auto px-4 pb-10">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-sm text-[var(--text-500)] leading-relaxed">
            Los descuentos aplican según las condiciones de cada comercio. 
            Presentá tu credencial de cliente al momento de usar el beneficio.
          </p>
        </div>
      </footer>
    </div>
  );
}
