"use client";

import { useState, useMemo } from "react";
import { BenefitCard } from "./benefit-card";
import { Input } from "@/components/ui/input";
import { IconSearch } from "@tabler/icons-react";
import type { Benefit } from "@/lib/supabase/types";

interface BenefitsGridProps {
  benefits: Benefit[];
}

// Category color mapping
export const categoryColors: Record<string, { bg: string; text: string; accent: string }> = {
  "Gastronomía": { bg: "bg-amber-500", text: "text-amber-700", accent: "from-amber-500 to-orange-500" },
  "Salud y Bienestar": { bg: "bg-emerald-500", text: "text-emerald-700", accent: "from-emerald-500 to-teal-500" },
  "Entretenimiento": { bg: "bg-purple-500", text: "text-purple-700", accent: "from-purple-500 to-indigo-500" },
  "Moda": { bg: "bg-rose-500", text: "text-rose-700", accent: "from-rose-500 to-pink-500" },
  "Belleza": { bg: "bg-fuchsia-500", text: "text-fuchsia-700", accent: "from-fuchsia-500 to-purple-500" },
  "Deportes": { bg: "bg-blue-500", text: "text-blue-700", accent: "from-blue-500 to-cyan-500" },
  "default": { bg: "bg-gray-500", text: "text-gray-700", accent: "from-gray-500 to-slate-500" },
};

export function BenefitsGrid({ benefits }: BenefitsGridProps) {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Extract unique categories
  const categories = useMemo(() => {
    const cats = new Set(benefits.map((b) => b.category));
    return Array.from(cats).sort();
  }, [benefits]);

  // Filter benefits
  const filteredBenefits = useMemo(() => {
    return benefits.filter((benefit) => {
      const matchesSearch =
        search === "" ||
        benefit.title.toLowerCase().includes(search.toLowerCase()) ||
        benefit.description.toLowerCase().includes(search.toLowerCase()) ||
        benefit.partner_name?.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        selectedCategory === null || benefit.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [benefits, search, selectedCategory]);

  if (benefits.length === 0) {
    return (
      <div className="text-center py-20">
        <div className="w-20 h-20 bg-[var(--brand-100)] rounded-2xl flex items-center justify-center mx-auto mb-4">
          <IconSearch className="h-9 w-9 text-[var(--brand-900)]" />
        </div>
        <h3 className="text-xl font-semibold text-[var(--text-900)] mb-2">
          Próximamente
        </h3>
        <p className="text-[var(--text-600)]">
          Estamos sumando nuevos comercios adheridos.
        </p>
      </div>
    );
  }

  return (
    <div>
      {/* Filters */}
      <div className="mb-8 space-y-4">
        {/* Search */}
        <div className="relative max-w-md mx-auto md:mx-0">
          <IconSearch className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          <Input
            type="text"
            placeholder="Buscar beneficio o comercio..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-12 h-12 bg-white border-2 border-gray-200 focus:border-[var(--brand-900)] rounded-xl text-base"
          />
        </div>

        {/* Category Filters - horizontal scroll on mobile */}
        {categories.length > 1 && (
          <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 md:mx-0 md:px-0 md:flex-wrap scrollbar-hide">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`flex-shrink-0 px-5 py-2.5 text-sm font-semibold rounded-full transition-all ${
                selectedCategory === null
                  ? "bg-[var(--brand-700)] text-white shadow-lg shadow-[var(--brand-700)]/25"
                  : "bg-white text-[var(--text-600)] border-2 border-gray-200 hover:border-[var(--brand-700)] hover:text-[var(--brand-900)]"
              }`}
            >
              Todos
            </button>
            {categories.map((category) => {
              const colors = categoryColors[category] || categoryColors.default;
              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`flex-shrink-0 px-5 py-2.5 text-sm font-semibold rounded-full transition-all flex items-center gap-2 ${
                    selectedCategory === category
                      ? `${colors.bg} text-white shadow-lg`
                      : "bg-white text-[var(--text-600)] border-2 border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full ${selectedCategory === category ? 'bg-white' : colors.bg}`} />
                  {category}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Results header */}
      <div className="flex items-center justify-between mb-6">
        <p className="text-sm text-[var(--text-600)]">
          <span className="font-semibold text-[var(--text-900)]">{filteredBenefits.length}</span>
          {" "}{filteredBenefits.length === 1 ? "beneficio disponible" : "beneficios disponibles"}
        </p>
        {(search || selectedCategory) && (
          <button
            onClick={() => {
              setSearch("");
              setSelectedCategory(null);
            }}
            className="text-sm font-medium text-[var(--brand-900)] hover:underline"
          >
            Limpiar filtros
          </button>
        )}
      </div>

      {/* Grid */}
      {filteredBenefits.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {filteredBenefits.map((benefit) => (
            <BenefitCard key={benefit.id} benefit={benefit} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
          <p className="text-[var(--text-600)] mb-3">
            No encontramos resultados para tu búsqueda.
          </p>
          <button
            onClick={() => {
              setSearch("");
              setSelectedCategory(null);
            }}
            className="text-sm font-semibold text-[var(--brand-900)] hover:underline"
          >
            Ver todos los beneficios
          </button>
        </div>
      )}
    </div>
  );
}
