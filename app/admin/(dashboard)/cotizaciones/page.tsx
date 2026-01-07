import { createClient } from "@/lib/supabase/server";
import { QuotesTable } from "@/components/admin/quotes-table";
import { Card, CardContent } from "@/components/ui/card";
import {
  IconFileText,
  IconClock,
  IconCheck,
  IconX,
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

  const { data: quotes, error } = await query.order("created_at", {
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
      color: "from-blue-500 to-indigo-500",
    },
    {
      label: "Pendientes",
      value: pendingQuotes || 0,
      icon: IconClock,
      color: "from-orange-500 to-amber-500",
    },
    {
      label: "Contactadas",
      value: contactedQuotes || 0,
      icon: IconTrendingUp,
      color: "from-cyan-500 to-teal-500",
    },
    {
      label: "Completadas",
      value: completedQuotes || 0,
      icon: IconCheck,
      color: "from-green-500 to-emerald-500",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Cotizaciones</h1>
        <p className="text-gray-600 mt-2">
          Gestioná todas las solicitudes de cotización
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label} className="border-0 shadow-md">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div
                    className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center shadow-lg`}
                  >
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">{stat.label}</p>
                    <p className="text-2xl font-bold text-gray-900">
                      {stat.value}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Quotes Table */}
      <Card className="border-0 shadow-md">
        <CardContent className="p-0">
          <QuotesTable
            quotes={quotes || []}
            initialStatusFilter={statusFilter}
          />
        </CardContent>
      </Card>
    </div>
  );
}

