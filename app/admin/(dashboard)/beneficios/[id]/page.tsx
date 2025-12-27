import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import { BenefitForm } from "@/components/admin/benefit-form";

interface EditBeneficioPageProps {
  params: Promise<{ id: string }>;
}

export default async function EditBeneficioPage({
  params,
}: EditBeneficioPageProps) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: benefit } = await supabase
    .from("benefits")
    .select("*")
    .eq("id", id)
    .single();

  if (!benefit) {
    notFound();
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Editar Beneficio</h1>
        <p className="text-gray-600">Modificá los datos del beneficio</p>
      </div>

      {/* Form */}
      <BenefitForm benefit={benefit} />
    </div>
  );
}

