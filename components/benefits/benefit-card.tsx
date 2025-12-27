"use client";

import { useState } from "react";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Gift,
  Calendar,
  Percent,
  ChevronDown,
  ChevronUp,
  Building2,
} from "lucide-react";
import type { Benefit } from "@/lib/supabase/types";

interface BenefitCardProps {
  benefit: Benefit;
}

export function BenefitCard({ benefit }: BenefitCardProps) {
  const [showTerms, setShowTerms] = useState(false);

  const isExpired = benefit.valid_until
    ? new Date(benefit.valid_until) < new Date()
    : false;

  return (
    <Card className="group overflow-hidden bg-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
      {/* Image or Gradient Header */}
      <div className="relative h-48 overflow-hidden">
        {benefit.image_url ? (
          <Image
            src={benefit.image_url}
            alt={benefit.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-cyan-500 via-teal-500 to-emerald-500 flex items-center justify-center">
            <Gift className="h-16 w-16 text-white/80" />
          </div>
        )}

        {/* Discount Badge */}
        {benefit.discount_percentage && (
          <div className="absolute top-4 right-4 bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-1.5 rounded-full text-sm font-bold shadow-lg flex items-center gap-1">
            <Percent className="h-4 w-4" />
            {benefit.discount_percentage}% OFF
          </div>
        )}

        {/* Category Badge */}
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-gray-700 px-3 py-1 rounded-full text-xs font-medium">
          {benefit.category}
        </div>

        {/* Expired Overlay */}
        {isExpired && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
            <span className="text-white font-bold text-lg">Expirado</span>
          </div>
        )}
      </div>

      <CardContent className="p-6">
        {/* Partner Info */}
        {benefit.partner_name && (
          <div className="flex items-center gap-2 mb-3">
            {benefit.partner_logo_url ? (
              <Image
                src={benefit.partner_logo_url}
                alt={benefit.partner_name}
                width={24}
                height={24}
                className="rounded"
              />
            ) : (
              <Building2 className="h-5 w-5 text-gray-400" />
            )}
            <span className="text-sm text-gray-500 font-medium">
              {benefit.partner_name}
            </span>
          </div>
        )}

        {/* Title */}
        <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">
          {benefit.title}
        </h3>

        {/* Description */}
        <p className="text-gray-600 text-sm mb-4 line-clamp-3">
          {benefit.description}
        </p>

        {/* Valid Until */}
        {benefit.valid_until && !isExpired && (
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
            <Calendar className="h-4 w-4" />
            <span>
              Válido hasta{" "}
              {new Date(benefit.valid_until).toLocaleDateString("es-AR", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </span>
          </div>
        )}

        {/* Terms & Conditions */}
        {benefit.terms_and_conditions && (
          <div className="border-t pt-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowTerms(!showTerms)}
              className="w-full justify-between text-gray-500 hover:text-gray-700 p-0 h-auto"
            >
              <span className="text-xs">Términos y condiciones</span>
              {showTerms ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </Button>

            {showTerms && (
              <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                {benefit.terms_and_conditions}
              </p>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

