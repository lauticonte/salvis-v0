import { createClient } from "@/lib/supabase/server";
import { Card, CardContent } from "@/components/ui/card";
import {
  IconGift,
  IconFileText,
  IconArrowRight,
  IconTrendingUp,
  IconClock,
  IconCheck,
} from "@tabler/icons-react";
import Link from "next/link";

export default async function AdminDashboard() {
  const supabase = await createClient();

  // Get statistics for both panels
  const { count: totalBenefits } = await supabase
    .from("benefits")
    .select("*", { count: "exact", head: true });

  const { count: activeBenefits } = await supabase
    .from("benefits")
    .select("*", { count: "exact", head: true })
    .eq("is_active", true);

  const { count: totalQuotes } = await supabase
    .from("quotes")
    .select("*", { count: "exact", head: true });

  const { count: pendingQuotes } = await supabase
    .from("quotes")
    .select("*", { count: "exact", head: true })
    .eq("status", "pending");

  const panels = [
    {
      id: "beneficios",
      title: "BENEFICIOS",
      description: "Gestioná todos los beneficios disponibles para tus clientes",
      href: "/admin/beneficios",
      icon: IconGift,
      gradient: "from-cyan-500 to-teal-500",
      bgGradient: "from-cyan-50 to-teal-50",
      stats: [
        { label: "Total", value: totalBenefits || 0 },
        { label: "Activos", value: activeBenefits || 0 },
      ],
    },
    {
      id: "cotizaciones",
      title: "COTIZACIONES",
      description: "Revisá y gestioná todas las solicitudes de cotización",
      href: "/admin/cotizaciones",
      icon: IconFileText,
      gradient: "from-blue-500 to-indigo-500",
      bgGradient: "from-blue-50 to-indigo-50",
      stats: [
        { label: "Total", value: totalQuotes || 0 },
        { label: "Pendientes", value: pendingQuotes || 0 },
      ],
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2">
          Seleccioná el panel que querés gestionar
        </p>
      </div>

      {/* Panel Selection Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {panels.map((panel) => {
          const Icon = panel.icon;
          return (
            <Link
              key={panel.id}
              href={panel.href}
              className="group block"
            >
              <Card className="border-2 border-gray-200 hover:border-gray-300 transition-all duration-300 hover:shadow-xl overflow-hidden h-full">
                <CardContent className="p-0">
                  {/* Header with gradient */}
                  <div
                    className={`bg-gradient-to-br ${panel.gradient} p-6 relative overflow-hidden`}
                  >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
                    <div className="relative z-10 flex items-center justify-between">
                      <div className="flex items-center gap-5 flex-1">
                        <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                          <Icon className="h-8 w-8 text-white" />
                        </div>
                        <div className="flex-1">
                          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
                            {panel.title}
                          </h2>
                          <p className="text-white/90 text-sm mt-2">
                            {panel.description}
                          </p>
                        </div>
                      </div>
                      <div className="text-white group-hover:translate-x-1 transition-transform">
                        <IconArrowRight className="h-7 w-7" />
                      </div>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className={`bg-gradient-to-br ${panel.bgGradient} p-6`}>
                    <div className="flex items-center justify-between">
                      {panel.stats.map((stat, index) => (
                        <div
                          key={index}
                          className="flex flex-col items-center flex-1"
                        >
                          <span className="text-3xl font-bold text-gray-900">
                            {stat.value}
                          </span>
                          <span className="text-sm text-gray-600 mt-1">
                            {stat.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="p-4 bg-white border-t border-gray-100">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Acceder al panel</span>
                      <IconArrowRight className="h-4 w-4 text-gray-400 group-hover:text-gray-600 group-hover:translate-x-1 transition-all" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>

      {/* Quick Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-0 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-teal-500 rounded-lg flex items-center justify-center">
                <IconGift className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-xs text-gray-500">Beneficios</p>
                <p className="text-lg font-bold text-gray-900">
                  {totalBenefits || 0}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg flex items-center justify-center">
                <IconCheck className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-xs text-gray-500">Activos</p>
                <p className="text-lg font-bold text-gray-900">
                  {activeBenefits || 0}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-lg flex items-center justify-center">
                <IconFileText className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-xs text-gray-500">Cotizaciones</p>
                <p className="text-lg font-bold text-gray-900">
                  {totalQuotes || 0}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-amber-500 rounded-lg flex items-center justify-center">
                <IconClock className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-xs text-gray-500">Pendientes</p>
                <p className="text-lg font-bold text-gray-900">
                  {pendingQuotes || 0}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

