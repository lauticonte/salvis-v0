"use client";

import { useState, useMemo } from "react";
import { BenefitCard } from "./benefit-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Filter } from "lucide-react";
import type { Benefit } from "@/lib/supabase/types";

interface BenefitsGridProps {
  benefits: Benefit[];
}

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
      <div className="text-center py-16">
        <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Filter className="h-10 w-10 text-gray-400" />
        </div>
        <h3 className="text-xl font-semibold text-gray-700 mb-2">
          No hay beneficios disponibles
        </h3>
        <p className="text-gray-500">
          Pronto agregaremos nuevos beneficios exclusivos para vos.
        </p>
      </div>
    );
  }

  return (
    <div>
      {/* Filters */}
      <div className="mb-8 space-y-4">
        {/* Search */}
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          <Input
            type="text"
            placeholder="Buscar beneficios..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 h-12 bg-white border-gray-200"
          />
        </div>

        {/* Category Filters */}
        {categories.length > 1 && (
          <div className="flex flex-wrap gap-2">
            <Button
              variant={selectedCategory === null ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(null)}
              className={
                selectedCategory === null
                  ? "bg-gradient-to-r from-cyan-600 to-teal-600"
                  : ""
              }
            >
              Todos
            </Button>
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className={
                  selectedCategory === category
                    ? "bg-gradient-to-r from-cyan-600 to-teal-600"
                    : ""
                }
              >
                {category}
              </Button>
            ))}
          </div>
        )}
      </div>

      {/* Results count */}
      <p className="text-sm text-gray-500 mb-6">
        {filteredBenefits.length}{" "}
        {filteredBenefits.length === 1 ? "beneficio" : "beneficios"}{" "}
        {selectedCategory && `en ${selectedCategory}`}
      </p>

      {/* Grid */}
      {filteredBenefits.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBenefits.map((benefit) => (
            <BenefitCard key={benefit.id} benefit={benefit} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-500">
            No se encontraron beneficios con esos criterios.
          </p>
          <Button
            variant="link"
            onClick={() => {
              setSearch("");
              setSelectedCategory(null);
            }}
            className="text-cyan-600"
          >
            Limpiar filtros
          </Button>
        </div>
      )}
    </div>
  );
}

