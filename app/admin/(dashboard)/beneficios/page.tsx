import { createClient } from "@/lib/supabase/server";
import { BenefitsTable } from "@/components/admin/benefits-table";
import { Button } from "@/components/ui/button";
import { IconGift, IconPlus, IconEye, IconEyeOff } from "@tabler/icons-react";
import Link from "next/link";

export default async function AdminBeneficiosPage() {
  const supabase = await createClient();

  const { data: benefits } = await supabase
    .from("benefits")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

  // Stats
  const totalBenefits = benefits?.length || 0;
  const activeBenefits = benefits?.filter((b) => b.is_active).length || 0;
  const inactiveBenefits = totalBenefits - activeBenefits;

  const stats = [
    {
      label: "Total",
      value: totalBenefits,
      icon: IconGift,
      color: "text-slate-600",
      bg: "bg-slate-100",
    },
    {
      label: "Activos",
      value: activeBenefits,
      icon: IconEye,
      color: "text-emerald-600",
      bg: "bg-emerald-100",
    },
    {
      label: "Inactivos",
      value: inactiveBenefits,
      icon: IconEyeOff,
      color: "text-gray-600",
      bg: "bg-gray-100",
    },
  ];

  return (
    <div className="space-y-4">
      {/* Header + Stats */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Beneficios</h1>
          <p className="text-gray-500 text-sm">Administrá los beneficios disponibles para tus clientes</p>
        </div>
        
        <div className="flex items-center gap-3 flex-wrap">
          {/* Compact stats */}
          <div className="flex items-center gap-2">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="flex items-center gap-2 bg-white rounded-lg border border-gray-200 px-3 py-2"
                >
                  <div className={`w-7 h-7 ${stat.bg} rounded-md flex items-center justify-center`}>
                    <Icon className={`h-4 w-4 ${stat.color}`} />
                  </div>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-lg font-bold text-gray-900">{stat.value}</span>
                    <span className="text-xs text-gray-500">{stat.label}</span>
                  </div>
                </div>
              );
            })}
          </div>
          
          {/* New benefit button */}
          <Link href="/admin/beneficios/nuevo">
            <Button className="bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-500 hover:to-teal-500 h-9 cursor-pointer">
              <IconPlus className="h-4 w-4 mr-1.5" />
              Nuevo
            </Button>
          </Link>
        </div>
      </div>

      {/* Benefits Grid */}
      {benefits && benefits.length > 0 ? (
        <BenefitsTable benefits={benefits} />
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <IconGift className="h-8 w-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            No hay beneficios
          </h3>
          <p className="text-gray-500 mb-6 text-sm">
            Creá tu primer beneficio para que tus clientes puedan verlo
          </p>
          <Link href="/admin/beneficios/nuevo">
            <Button className="bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-500 hover:to-teal-500 cursor-pointer">
              <IconPlus className="h-4 w-4 mr-2" />
              Crear primer beneficio
            </Button>
          </Link>
        </div>
      )}
    </div>
  );
}
