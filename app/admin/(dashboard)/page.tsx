import { createClient } from "@/lib/supabase/server";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Gift, Clock, CheckCircle } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default async function AdminDashboard() {
  const supabase = await createClient();

  // Get statistics
  const { count: totalBenefits } = await supabase
    .from("benefits")
    .select("*", { count: "exact", head: true });

  const { count: activeBenefits } = await supabase
    .from("benefits")
    .select("*", { count: "exact", head: true })
    .eq("is_active", true);

  const { data: recentBenefits } = await supabase
    .from("benefits")
    .select("id, title, is_active, created_at")
    .order("created_at", { ascending: false })
    .limit(5);

  const stats = [
    {
      name: "Total Beneficios",
      value: totalBenefits || 0,
      icon: Gift,
      color: "from-cyan-500 to-teal-500",
    },
    {
      name: "Beneficios Activos",
      value: activeBenefits || 0,
      icon: CheckCircle,
      color: "from-green-500 to-emerald-500",
    },
    {
      name: "Inactivos",
      value: (totalBenefits || 0) - (activeBenefits || 0),
      icon: Clock,
      color: "from-orange-500 to-amber-500",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600">
            Bienvenido al panel de administración de Salvis
          </p>
        </div>
        <Link href="/admin/beneficios/nuevo">
          <Button className="bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-500 hover:to-teal-500">
            <Gift className="h-4 w-4 mr-2" />
            Nuevo Beneficio
          </Button>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat) => (
          <Card key={stat.name} className="border-0 shadow-md">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div
                  className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center shadow-lg`}
                >
                  <stat.icon className="h-6 w-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">{stat.name}</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {stat.value}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Benefits */}
      <Card className="border-0 shadow-md">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg">Beneficios Recientes</CardTitle>
          <Link href="/admin/beneficios">
            <Button variant="ghost" size="sm">
              Ver todos
            </Button>
          </Link>
        </CardHeader>
        <CardContent>
          {recentBenefits && recentBenefits.length > 0 ? (
            <div className="space-y-4">
              {recentBenefits.map((benefit) => (
                <Link
                  key={benefit.id}
                  href={`/admin/beneficios/${benefit.id}`}
                  className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-2 h-2 rounded-full ${
                        benefit.is_active ? "bg-green-500" : "bg-gray-300"
                      }`}
                    />
                    <span className="font-medium text-gray-900">
                      {benefit.title}
                    </span>
                  </div>
                  <span className="text-sm text-gray-500">
                    {new Date(benefit.created_at).toLocaleDateString("es-AR")}
                  </span>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <Gift className="h-12 w-12 mx-auto mb-3 text-gray-300" />
              <p>No hay beneficios todavía</p>
              <Link href="/admin/beneficios/nuevo">
                <Button variant="link" className="text-cyan-600">
                  Crear el primero
                </Button>
              </Link>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

