"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import {
  Edit,
  Trash2,
  MoreVertical,
  Eye,
  EyeOff,
  GripVertical,
} from "lucide-react";
import type { Benefit } from "@/lib/supabase/types";

interface BenefitsTableProps {
  benefits: Benefit[];
}

export function BenefitsTable({ benefits: initialBenefits }: BenefitsTableProps) {
  const router = useRouter();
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
    <div className="bg-white rounded-xl shadow-md overflow-hidden">
      {/* Desktop Table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Beneficio
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Categoría
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Descuento
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Estado
              </th>
              <th className="px-6 py-4 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Acciones
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {benefits.map((benefit) => (
              <tr
                key={benefit.id}
                className="hover:bg-gray-50 transition-colors"
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <GripVertical className="h-4 w-4 text-gray-300 cursor-grab" />
                    <div>
                      <p className="font-medium text-gray-900">
                        {benefit.title}
                      </p>
                      {benefit.partner_name && (
                        <p className="text-sm text-gray-500">
                          {benefit.partner_name}
                        </p>
                      )}
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
                    {benefit.category}
                  </span>
                </td>
                <td className="px-6 py-4">
                  {benefit.discount_percentage ? (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-orange-100 text-orange-700">
                      {benefit.discount_percentage}% OFF
                    </span>
                  ) : (
                    <span className="text-gray-400">-</span>
                  )}
                </td>
                <td className="px-6 py-4">
                  <button
                    onClick={() => toggleActive(benefit.id, benefit.is_active)}
                    disabled={loadingId === benefit.id}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${
                      benefit.is_active
                        ? "bg-green-100 text-green-700 hover:bg-green-200"
                        : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                    }`}
                  >
                    {benefit.is_active ? (
                      <>
                        <Eye className="h-3 w-3" />
                        Activo
                      </>
                    ) : (
                      <>
                        <EyeOff className="h-3 w-3" />
                        Inactivo
                      </>
                    )}
                  </button>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-end gap-2">
                    <Link href={`/admin/beneficios/${benefit.id}`}>
                      <Button variant="ghost" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </Link>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => deleteBenefit(benefit.id)}
                      disabled={loadingId === benefit.id}
                      className="text-red-600 hover:text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden divide-y">
        {benefits.map((benefit) => (
          <div key={benefit.id} className="p-4 space-y-3">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-medium text-gray-900">{benefit.title}</h3>
                {benefit.partner_name && (
                  <p className="text-sm text-gray-500">{benefit.partner_name}</p>
                )}
              </div>
              <button
                onClick={() => toggleActive(benefit.id, benefit.is_active)}
                disabled={loadingId === benefit.id}
                className={`px-2 py-1 rounded-full text-xs font-medium ${
                  benefit.is_active
                    ? "bg-green-100 text-green-700"
                    : "bg-gray-100 text-gray-500"
                }`}
              >
                {benefit.is_active ? "Activo" : "Inactivo"}
              </button>
            </div>

            <div className="flex items-center gap-2 text-sm">
              <span className="px-2 py-0.5 rounded bg-gray-100 text-gray-700">
                {benefit.category}
              </span>
              {benefit.discount_percentage && (
                <span className="px-2 py-0.5 rounded bg-orange-100 text-orange-700">
                  {benefit.discount_percentage}% OFF
                </span>
              )}
            </div>

            <div className="flex items-center gap-2 pt-2 border-t">
              <Link href={`/admin/beneficios/${benefit.id}`} className="flex-1">
                <Button variant="outline" size="sm" className="w-full">
                  <Edit className="h-4 w-4 mr-2" />
                  Editar
                </Button>
              </Link>
              <Button
                variant="outline"
                size="sm"
                onClick={() => deleteBenefit(benefit.id)}
                disabled={loadingId === benefit.id}
                className="text-red-600 border-red-200 hover:bg-red-50"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

