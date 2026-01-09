import { createClient } from "@/lib/supabase/server";
import { QuotesTable } from "@/components/admin/quotes-table";
import {
  IconFileText,
  IconClock,
  IconCheck,
  IconTrendingUp,
} from "@tabler/icons-react";

export default async function CotizacionesPage({
  searchParams,
}: {
  searchParams: { status?: string };
}) {
  const supabase = await createClient();
  const statusFilter = searchParams.status || "all";

  // Build query based on filter
  let query = supabase.from("quotes").select("*");

  if (statusFilter !== "all") {
    query = query.eq("status", statusFilter);
  }

  const { data: quotes } = await query.order("created_at", {
    ascending: false,
  });

  // Get statistics
  const { count: totalQuotes } = await supabase
    .from("quotes")
    .select("*", { count: "exact", head: true });

  const { count: pendingQuotes } = await supabase
    .from("quotes")
    .select("*", { count: "exact", head: true })
    .eq("status", "pending");

  const { count: contactedQuotes } = await supabase
    .from("quotes")
    .select("*", { count: "exact", head: true })
    .eq("status", "contacted");

  const { count: completedQuotes } = await supabase
    .from("quotes")
    .select("*", { count: "exact", head: true })
    .eq("status", "completed");

  const stats = [
    {
      label: "Total",
      value: totalQuotes || 0,
      icon: IconFileText,
      color: "text-slate-600",
      bg: "bg-slate-100",
    },
    {
      label: "Pendientes",
      value: pendingQuotes || 0,
      icon: IconClock,
      color: "text-amber-600",
      bg: "bg-amber-100",
    },
    {
      label: "Contactadas",
      value: contactedQuotes || 0,
      icon: IconTrendingUp,
      color: "text-sky-600",
      bg: "bg-sky-100",
    },
    {
      label: "Completadas",
      value: completedQuotes || 0,
      icon: IconCheck,
      color: "text-emerald-600",
      bg: "bg-emerald-100",
    },
  ];

  return (
    <div className="space-y-4">
      {/* Header + Stats inline */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Cotizaciones</h1>
          <p className="text-gray-500 text-sm">Gestión de potenciales clientes</p>
        </div>
        
        {/* Compact stats */}
        <div className="flex items-center gap-2 flex-wrap">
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
      </div>

      {/* Quotes Grid */}
      <QuotesTable
        quotes={quotes || []}
        initialStatusFilter={statusFilter}
      />
    </div>
  );
}
