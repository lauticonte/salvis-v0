"use client";

import { useState } from "react";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import {
  IconCalendar,
  IconChevronDown,
  IconChevronUp,
  IconMapPin,
  IconGift,
} from "@tabler/icons-react";
import type { Benefit } from "@/lib/supabase/types";
import { categoryColors } from "./benefits-grid";

interface BenefitCardProps {
  benefit: Benefit;
}

export function BenefitCard({ benefit }: BenefitCardProps) {
  const [showTerms, setShowTerms] = useState(false);

  const isExpired = benefit.valid_until
    ? new Date(benefit.valid_until) < new Date()
    : false;

  const colors = categoryColors[benefit.category] || categoryColors.default;

  return (
    <Card className={`group overflow-hidden bg-white border-2 border-gray-200 hover:border-[var(--brand-900)] transition-all duration-300 hover:shadow-xl ${isExpired ? 'opacity-60' : ''}`}>
      {/* Header with image */}
      <div className={`relative bg-gradient-to-br ${colors.accent} overflow-hidden`}>
        {/* Decorative circle */}
        <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 z-10" />
        
        {benefit.image_url ? (
          <div className="relative w-full min-h-[180px]">
            <Image
              src={benefit.image_url}
              alt={benefit.title}
              width={800}
              height={600}
              className="w-full h-auto object-contain"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>
        ) : (
          <div className="h-[180px] flex items-center justify-center">
            <div className="text-center">
              <div className="w-20 h-20 mx-auto bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-3">
                <IconGift className="w-10 h-10 text-white" />
              </div>
              <p className="text-white/80 text-sm font-medium">Beneficio exclusivo</p>
            </div>
          </div>
        )}

        {/* Content overlay */}
        <div className="absolute inset-0 p-4 flex flex-col justify-between pointer-events-none">
          {/* Top row: discount badge */}
          <div className="flex justify-end">
            {benefit.discount_percentage && (
              <div className="bg-white text-gray-900 px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                {benefit.discount_percentage}% dto.
              </div>
            )}
          </div>
          
          {/* Bottom row: partner logo or icon */}
          <div className="flex items-end justify-between">
            {benefit.partner_logo_url ? (
              <div className="w-12 h-12 bg-white rounded-xl p-2 shadow-lg">
                <Image
                  src={benefit.partner_logo_url}
                  alt={benefit.partner_name || ""}
                  width={40}
                  height={40}
                  className="w-full h-full object-contain"
                />
              </div>
            ) : (
              <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                <IconGift className="w-6 h-6 text-white" />
              </div>
            )}
          </div>
        </div>

        {/* Expired overlay */}
        {isExpired && (
          <div className="absolute inset-0 bg-gray-900/60 flex items-center justify-center">
            <span className="bg-white text-gray-900 px-4 py-2 rounded-full text-sm font-semibold">
              Beneficio vencido
            </span>
          </div>
        )}
      </div>

      <CardContent className="p-5">
        {/* Category pill */}
        <span className={`inline-flex items-center gap-1.5 text-xs font-semibold ${colors.text} bg-gray-100 px-2.5 py-1 rounded-full mb-3`}>
          <span className={`w-1.5 h-1.5 rounded-full ${colors.bg}`} />
          {benefit.category}
        </span>

        {/* Title */}
        <h3 className="text-lg font-bold text-[var(--text-900)] mb-1.5 line-clamp-2 group-hover:text-[var(--brand-900)] transition-colors">
          {benefit.title}
        </h3>

        {/* Partner */}
        {benefit.partner_name && (
          <p className="text-sm text-[var(--text-500)] mb-2 flex items-center gap-1.5">
            <IconMapPin className="h-4 w-4 flex-shrink-0" />
            <span className="truncate">{benefit.partner_name}</span>
          </p>
        )}

        {/* Description */}
        <p className="text-sm text-[var(--text-600)] mb-4 line-clamp-2 leading-relaxed">
          {benefit.description}
        </p>

        {/* Valid Until */}
        {benefit.valid_until && !isExpired && (
          <div className="flex items-center gap-2 text-xs text-[var(--text-500)] mb-4 bg-gray-50 px-3 py-2 rounded-lg">
            <IconCalendar className="h-4 w-4" />
            <span>
              Válido hasta{" "}
              {new Date(benefit.valid_until).toLocaleDateString("es-AR", {
                day: "numeric",
                month: "long",
              })}
            </span>
          </div>
        )}

        {/* Terms & Conditions */}
        {benefit.terms_and_conditions && (
          <div className="border-t border-gray-100 pt-4">
            <button
              onClick={() => setShowTerms(!showTerms)}
              className="flex items-center justify-between w-full text-xs text-[var(--text-500)] hover:text-[var(--brand-900)] transition-colors"
            >
              <span className="font-medium">Condiciones del beneficio</span>
              {showTerms ? (
                <IconChevronUp className="h-4 w-4" />
              ) : (
                <IconChevronDown className="h-4 w-4" />
              )}
            </button>

            {showTerms && (
              <p className="text-xs text-[var(--text-500)] mt-3 leading-relaxed bg-gray-50 p-3 rounded-lg">
                {benefit.terms_and_conditions}
              </p>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
