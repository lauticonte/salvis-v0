import { createClient } from "@/lib/supabase/server";
import { BenefitsTable } from "@/components/admin/benefits-table";
import { Button } from "@/components/ui/button";
import { IconGift, IconPlus } from "@tabler/icons-react";
import Link from "next/link";

export default async function AdminBeneficiosPage() {
  const supabase = await createClient();

  const { data: benefits } = await supabase
    .from("benefits")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Beneficios</h1>
          <p className="text-gray-600">
            Administrá los beneficios disponibles para tus clientes
          </p>
        </div>
        <Link href="/admin/beneficios/nuevo">
          <Button className="bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-500 hover:to-teal-500">
            <IconPlus className="h-4 w-4 mr-2" />
            Nuevo Beneficio
          </Button>
        </Link>
      </div>

      {/* Table or Empty State */}
      {benefits && benefits.length > 0 ? (
        <BenefitsTable benefits={benefits} />
      ) : (
        <div className="bg-white rounded-xl shadow-md p-12 text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <IconGift className="h-8 w-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            No hay beneficios
          </h3>
          <p className="text-gray-500 mb-6">
            Creá tu primer beneficio para que tus clientes puedan verlo
          </p>
          <Link href="/admin/beneficios/nuevo">
            <Button className="bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-500 hover:to-teal-500">
              <IconPlus className="h-4 w-4 mr-2" />
              Crear primer beneficio
            </Button>
          </Link>
        </div>
      )}
    </div>
  );
}

