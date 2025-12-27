import { createClient } from "@/lib/supabase/server";
import { BenefitsGrid } from "@/components/benefits/benefits-grid";
import { BenefitsHeader } from "@/components/benefits/benefits-header";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Beneficios Exclusivos | Salvis Organización de Seguros",
  description:
    "Descubrí los beneficios exclusivos disponibles para clientes de Salvis Organización de Seguros.",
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
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <BenefitsHeader />

      <main className="container mx-auto px-4 py-12">
        <BenefitsGrid benefits={benefits || []} />
      </main>
    </div>
  );
}

