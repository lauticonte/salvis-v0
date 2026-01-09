"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import {
  IconEdit,
  IconTrash,
  IconEye,
  IconEyeOff,
  IconRefresh,
  IconGift,
  IconHeart,
  IconDeviceGamepad,
  IconPlane,
  IconDeviceDesktop,
  IconSchool,
  IconShirt,
  IconTools,
  IconPackage,
  IconCalendar,
  IconBuildingStore,
} from "@tabler/icons-react";
import type { Benefit } from "@/lib/supabase/types";

interface BenefitsTableProps {
  benefits: Benefit[];
}

const categoryConfig: Record<string, { icon: typeof IconGift; gradient: string }> = {
  "Gastronomía": { icon: IconGift, gradient: "from-amber-500 to-orange-500" },
  "Salud y Bienestar": { icon: IconHeart, gradient: "from-emerald-500 to-teal-500" },
  "Entretenimiento": { icon: IconDeviceGamepad, gradient: "from-purple-500 to-indigo-500" },
  "Viajes": { icon: IconPlane, gradient: "from-sky-500 to-blue-500" },
  "Tecnología": { icon: IconDeviceDesktop, gradient: "from-slate-500 to-gray-600" },
  "Educación": { icon: IconSchool, gradient: "from-blue-500 to-indigo-500" },
  "Moda": { icon: IconShirt, gradient: "from-rose-500 to-pink-500" },
  "Servicios": { icon: IconTools, gradient: "from-cyan-500 to-teal-500" },
  "Otros": { icon: IconPackage, gradient: "from-gray-500 to-gray-600" },
};

export function BenefitsTable({ benefits: initialBenefits }: BenefitsTableProps) {
  const router = useRouter();
  const supabase = createClient();
  const [benefits, setBenefits] = useState(initialBenefits);
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const refreshBenefits = async () => {
    setIsRefreshing(true);
    try {
      const { data, error } = await supabase
        .from("benefits")
        .select("*")
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: false });
      
      if (!error && data) {
        setBenefits(data);
      }
      router.refresh();
    } catch (error) {
      // Silent error
    } finally {
      setIsRefreshing(false);
    }
  };

  const toggleActive = async (id: string, currentState: boolean) => {
    setLoadingId(id);
    const { error } = await supabase
      .from("benefits")
      .update({ is_active: !currentState })
      .eq("id", id);

    if (!error) {
      setBenefits(
        benefits.map((b) =>
          b.id === id ? { ...b, is_active: !currentState } : b
        )
      );
    }
    setLoadingId(null);
  };

  const deleteBenefit = async (id: string) => {
    if (!confirm("¿Estás seguro de que querés eliminar este beneficio?")) {
      return;
    }

    setLoadingId(id);
    const { error } = await supabase.from("benefits").delete().eq("id", id);

    if (!error) {
      setBenefits(benefits.filter((b) => b.id !== id));
    }
    setLoadingId(null);
  };

  const formatDate = (dateString: string | null) => {
    if (!dateString) return null;
    return new Intl.DateTimeFormat("es-AR", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).format(new Date(dateString));
  };

  if (benefits.length === 0) {
    return (
      <div className="p-12 text-center bg-white rounded-xl border border-gray-200">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <IconPackage className="h-8 w-8 text-gray-400" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-1">
          No hay beneficios
        </h3>
        <p className="text-gray-500 text-sm">
          Creá tu primer beneficio para comenzar.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm text-gray-500">
          {benefits.length} {benefits.length === 1 ? "beneficio" : "beneficios"}
        </span>
        <Button
          variant="outline"
          size="sm"
          onClick={refreshBenefits}
          disabled={isRefreshing}
          className="h-9 px-3 border-gray-200 bg-white hover:bg-gray-50 text-gray-600 cursor-pointer"
        >
          <IconRefresh className={`h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`} />
        </Button>
      </div>

      {/* Grid de Cards */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-3">
        {benefits.map((benefit) => {
          const category = categoryConfig[benefit.category] || categoryConfig["Otros"];
          const CategoryIcon = category.icon;
          const isLoading = loadingId === benefit.id;

          return (
            <div
              key={benefit.id}
              className={`group bg-white rounded-xl border border-gray-200 hover:border-gray-300 hover:shadow-md transition-all duration-200 overflow-hidden ${
                !benefit.is_active ? "opacity-60" : ""
              }`}
            >
              {/* Top color bar */}
              <div className={`h-1 bg-gradient-to-r ${category.gradient}`} />
              
              <div className="p-4">
                {/* Header row */}
                <div className="flex items-start gap-3 mb-3">
                  {/* Category icon */}
                  <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${category.gradient} flex items-center justify-center flex-shrink-0 shadow-sm`}>
                    <CategoryIcon className="h-5 w-5 text-white" />
                  </div>
                  
                  {/* Title & partner */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-gray-900 leading-tight line-clamp-1">
                      {benefit.title}
                    </h3>
                    <div className="flex items-center gap-1.5 mt-0.5 text-sm text-gray-500">
                      {benefit.partner_name && (
                        <>
                          <IconBuildingStore className="h-3 w-3" />
                          <span className="truncate">{benefit.partner_name}</span>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Status badge */}
                  <button
                    onClick={() => toggleActive(benefit.id, benefit.is_active)}
                    disabled={isLoading}
                    className={`flex-shrink-0 text-xs font-semibold px-2.5 py-1 rounded-full transition-colors cursor-pointer ${
                      benefit.is_active
                        ? "bg-emerald-500 text-white hover:bg-emerald-600"
                        : "bg-gray-200 text-gray-600 hover:bg-gray-300"
                    } ${isLoading ? "opacity-50 cursor-not-allowed" : ""}`}
                  >
                    {benefit.is_active ? "Activo" : "Inactivo"}
                  </button>
                </div>

                {/* Description */}
                <div className="mb-3">
                  {benefit.description ? (
                    <p className="text-sm text-gray-600 line-clamp-2">
                      {benefit.description}
                    </p>
                  ) : (
                    <p className="text-sm text-gray-400 italic">
                      Sin descripción
                    </p>
                  )}
                </div>

                {/* Tags row */}
                <div className="flex items-center gap-2 mb-3">
                  <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-700">
                    {benefit.category}
                  </span>
                  {benefit.discount_percentage && (
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-bold bg-teal-100 text-teal-700">
                      {benefit.discount_percentage}% OFF
                    </span>
                  )}
                  {benefit.valid_until && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium bg-amber-50 text-amber-700">
                      <IconCalendar className="h-3 w-3" />
                      {formatDate(benefit.valid_until)}
                    </span>
                  )}
                </div>

                {/* Footer: actions */}
                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                  {/* Visibility toggle */}
                  <button
                    onClick={() => toggleActive(benefit.id, benefit.is_active)}
                    disabled={isLoading}
                    className={`flex items-center gap-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      benefit.is_active
                        ? "text-emerald-600 hover:text-emerald-700"
                        : "text-gray-500 hover:text-gray-700"
                    } ${isLoading ? "opacity-50 cursor-not-allowed" : ""}`}
                  >
                    {benefit.is_active ? (
                      <>
                        <IconEye className="h-4 w-4" />
                        Visible
                      </>
                    ) : (
                      <>
                        <IconEyeOff className="h-4 w-4" />
                        Oculto
                      </>
                    )}
                  </button>
                  
                  {/* Actions */}
                  <div className="flex items-center gap-1">
                    <Link href={`/admin/beneficios/${benefit.id}`}>
                      <button
                        className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-blue-500 hover:bg-blue-600 text-white transition-colors shadow-sm cursor-pointer"
                        title="Editar"
                      >
                        <IconEdit className="h-4 w-4" />
                      </button>
                    </Link>
                    <button
                      onClick={() => deleteBenefit(benefit.id)}
                      disabled={isLoading}
                      className={`inline-flex items-center justify-center w-8 h-8 rounded-lg bg-red-500 hover:bg-red-600 text-white transition-colors shadow-sm cursor-pointer ${
                        isLoading ? "opacity-50 cursor-not-allowed" : ""
                      }`}
                      title="Eliminar"
                    >
                      <IconTrash className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
