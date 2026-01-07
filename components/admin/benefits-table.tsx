"use client";

import { useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import {
  IconEdit,
  IconTrash,
  IconEye,
  IconEyeOff,
  IconPercentage,
} from "@tabler/icons-react";
import type { Benefit } from "@/lib/supabase/types";

interface BenefitsTableProps {
  benefits: Benefit[];
}

export function BenefitsTable({ benefits: initialBenefits }: BenefitsTableProps) {
  const supabase = createClient();
  const [benefits, setBenefits] = useState(initialBenefits);
  const [loadingId, setLoadingId] = useState<string | null>(null);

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

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {benefits.map((benefit) => {
        const isLoading = loadingId === benefit.id;
        
        return (
          <div
            key={benefit.id}
            className={`bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md hover:border-gray-300 transition-all duration-200 p-6 ${
              !benefit.is_active ? "opacity-60" : ""
            }`}
          >
              {/* Header */}
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-900 text-base mb-1 line-clamp-2">
                    {benefit.title}
                  </h3>
                  {benefit.partner_name && (
                    <p className="text-sm text-gray-500 truncate">
                      {benefit.partner_name}
                    </p>
                  )}
                </div>
                
                {/* Status Badge */}
                <button
                  onClick={() => toggleActive(benefit.id, benefit.is_active)}
                  disabled={isLoading}
                  className={`flex-shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold transition-colors border-2 ${
                    benefit.is_active
                      ? "bg-green-100 text-green-800 border-green-200 hover:bg-green-200"
                      : "bg-gray-100 text-gray-600 border-gray-200 hover:bg-gray-200"
                  } ${isLoading ? "opacity-50 cursor-not-allowed" : ""}`}
                >
                  {benefit.is_active ? (
                    <>
                      <IconEye className="h-3.5 w-3.5" />
                      Activo
                    </>
                  ) : (
                    <>
                      <IconEyeOff className="h-3.5 w-3.5" />
                      Inactivo
                    </>
                  )}
                </button>
              </div>

              {/* Description */}
              {benefit.description && (
                <p className="text-sm text-gray-600 line-clamp-2 mb-4">
                  {benefit.description}
                </p>
              )}

              {/* Footer */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center px-2.5 py-1 rounded text-xs font-medium bg-gray-100 text-gray-700 border border-gray-200">
                    {benefit.category}
                  </span>
                  {benefit.discount_percentage && (
                    <span className="inline-flex items-center px-2.5 py-1 rounded text-xs font-semibold bg-teal-50 text-teal-700 border border-teal-200">
                      {benefit.discount_percentage}% OFF
                    </span>
                  )}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2">
                  <Link href={`/admin/beneficios/${benefit.id}`}>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="h-8 w-8 p-0 text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                    >
                      <IconEdit className="h-4 w-4" />
                    </Button>
                  </Link>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => deleteBenefit(benefit.id)}
                    disabled={isLoading}
                    className="h-8 w-8 p-0 text-red-600 hover:text-red-700 hover:bg-red-50"
                  >
                    <IconTrash className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          );
        })}

      {/* Empty State */}
      {benefits.length === 0 && (
        <div className="col-span-full flex flex-col items-center justify-center py-16 px-4 bg-white rounded-lg border border-dashed border-gray-300">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
            <IconPercentage className="h-8 w-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-1">
            No hay beneficios
          </h3>
          <p className="text-sm text-gray-500 text-center max-w-md">
            Creá tu primer beneficio para comenzar
          </p>
        </div>
      )}
    </div>
  );
}

