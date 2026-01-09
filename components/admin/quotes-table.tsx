"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  IconMail,
  IconPhone,
  IconMapPin,
  IconShield,
  IconMessage,
  IconCheck,
  IconClock,
  IconX,
  IconRefresh,
  IconBrandWhatsapp,
  IconCar,
  IconHome,
  IconHeart,
  IconFileText,
  IconBuildingStore,
  IconPlane,
  IconStethoscope,
  IconPackage,
} from "@tabler/icons-react";
import type { Quote } from "@/lib/supabase/types";

interface QuotesTableProps {
  quotes: Quote[];
  initialStatusFilter?: string;
}

const statusConfig = {
  pending: {
    label: "Pendiente",
    bg: "bg-amber-500",
    text: "text-white",
  },
  contacted: {
    label: "Contactada",
    bg: "bg-sky-500",
    text: "text-white",
  },
  completed: {
    label: "Completada",
    bg: "bg-emerald-500",
    text: "text-white",
  },
  cancelled: {
    label: "Cancelada",
    bg: "bg-gray-400",
    text: "text-white",
  },
};

const insuranceTypeConfig: Record<string, { label: string; icon: typeof IconCar; gradient: string }> = {
  auto: { label: "Auto", icon: IconCar, gradient: "from-blue-500 to-blue-600" },
  hogar: { label: "Hogar", icon: IconHome, gradient: "from-amber-500 to-orange-500" },
  vida: { label: "Vida", icon: IconHeart, gradient: "from-rose-500 to-pink-500" },
  cauciones: { label: "Cauciones", icon: IconFileText, gradient: "from-slate-500 to-slate-600" },
  comercio: { label: "Comercio", icon: IconBuildingStore, gradient: "from-violet-500 to-purple-500" },
  viajero: { label: "Viajero", icon: IconPlane, gradient: "from-cyan-500 to-teal-500" },
  salud: { label: "Salud", icon: IconStethoscope, gradient: "from-emerald-500 to-green-500" },
  otros: { label: "Otros", icon: IconPackage, gradient: "from-gray-500 to-gray-600" },
};

export function QuotesTable({
  quotes: initialQuotes,
  initialStatusFilter = "all",
}: QuotesTableProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const supabase = createClient();
  const [quotes, setQuotes] = useState(initialQuotes);
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState(initialStatusFilter);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [expandedMessage, setExpandedMessage] = useState<string | null>(null);

  const refreshQuotes = async () => {
    setIsRefreshing(true);
    
    let query = supabase.from("quotes").select("*");
    if (statusFilter !== "all") {
      query = query.eq("status", statusFilter);
    }
    
    const { data, error } = await query.order("created_at", { ascending: false });
    
    if (!error && data) {
      setQuotes(data);
    }
    
    router.refresh();
    setIsRefreshing(false);
  };

  const updateStatus = async (
    id: string,
    newStatus: "pending" | "contacted" | "completed" | "cancelled"
  ) => {
    setLoadingId(id);
    
    try {
      const response = await fetch(`/api/quotes/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });

      if (response.ok) {
        const result = await response.json();
        if (result.success && result.data) {
          setQuotes(
            quotes.map((q) =>
              q.id === id ? { ...q, status: newStatus as Quote["status"] } : q
            )
          );
        }
      }
    } catch (error) {
      // Silent error
    } finally {
      setLoadingId(null);
    }
  };

  const handleStatusFilterChange = (value: string) => {
    setStatusFilter(value);
    const params = new URLSearchParams(searchParams.toString());
    if (value === "all") {
      params.delete("status");
    } else {
      params.set("status", value);
    }
    router.push(`/admin/cotizaciones?${params.toString()}`);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    const timeStr = date.toLocaleTimeString("es-AR", {
      hour: "2-digit",
      minute: "2-digit",
    });

    if (date.toDateString() === today.toDateString()) return `Hoy ${timeStr}`;
    if (date.toDateString() === yesterday.toDateString()) return `Ayer ${timeStr}`;

    return new Intl.DateTimeFormat("es-AR", {
      day: "2-digit",
      month: "short",
    }).format(date) + ` ${timeStr}`;
  };

  if (quotes.length === 0) {
    return (
      <div className="p-12 text-center bg-white rounded-xl border border-gray-200">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <IconShield className="h-8 w-8 text-gray-400" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-1">
          No hay cotizaciones
        </h3>
        <p className="text-gray-500 text-sm">
          {statusFilter !== "all"
            ? "No hay cotizaciones con este estado."
            : "Aún no se han recibido solicitudes."}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Header con filtros */}
      <div className="flex items-center justify-between gap-3">
        <Select value={statusFilter} onValueChange={handleStatusFilterChange}>
          <SelectTrigger className="w-[170px] h-9 text-sm border-gray-200 bg-white">
            <SelectValue placeholder="Filtrar" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos los estados</SelectItem>
            <SelectItem value="pending">Pendientes</SelectItem>
            <SelectItem value="contacted">Contactadas</SelectItem>
            <SelectItem value="completed">Completadas</SelectItem>
            <SelectItem value="cancelled">Canceladas</SelectItem>
          </SelectContent>
        </Select>
        
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500">
            {quotes.length} cotizaciones
          </span>
          <Button
            variant="outline"
            size="sm"
            onClick={refreshQuotes}
            disabled={isRefreshing}
            className="h-9 px-3 border-gray-200 bg-white hover:bg-gray-50 text-gray-600 cursor-pointer"
          >
            <IconRefresh className={`h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`} />
          </Button>
        </div>
      </div>

      {/* Grid de Cards */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-3">
        {quotes.map((quote) => {
          const status = statusConfig[quote.status];
          const insurance = insuranceTypeConfig[quote.insurance_type] || {
            label: quote.insurance_type,
            icon: IconPackage,
            gradient: "from-gray-500 to-gray-600",
          };
          const InsuranceIcon = insurance.icon;
          const isLoading = loadingId === quote.id;
          const showMessage = expandedMessage === quote.id;

          return (
            <div
              key={quote.id}
              className="group bg-white rounded-xl border border-gray-200 hover:border-gray-300 hover:shadow-md transition-all duration-200 overflow-hidden"
            >
              {/* Top color bar based on insurance type */}
              <div className={`h-1 bg-gradient-to-r ${insurance.gradient}`} />
              
              <div className="p-4">
                {/* Header row */}
                <div className="flex items-start gap-3 mb-3">
                  {/* Insurance icon */}
                  <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${insurance.gradient} flex items-center justify-center flex-shrink-0 shadow-sm`}>
                    <InsuranceIcon className="h-5 w-5 text-white" />
                  </div>
                  
                  {/* Name & type */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-gray-900 leading-tight truncate">
                      {quote.name}
                    </h3>
                    <div className="flex items-center gap-1.5 mt-0.5 text-sm text-gray-500">
                      <span className="font-medium text-gray-600">{insurance.label}</span>
                      {quote.location && (
                        <>
                          <span className="text-gray-300">•</span>
                          <IconMapPin className="h-3 w-3" />
                          <span className="truncate">{quote.location}</span>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Status badge */}
                  <span className={`${status.bg} ${status.text} text-xs font-semibold px-2.5 py-1 rounded-full flex-shrink-0`}>
                    {status.label}
                  </span>
                </div>

                {/* Contact info */}
                <div className="flex items-center gap-4 text-sm mb-3">
                  <a
                    href={`mailto:${quote.email}`}
                    className="flex items-center gap-1.5 text-gray-600 hover:text-blue-600 transition-colors min-w-0"
                  >
                    <IconMail className="h-4 w-4 flex-shrink-0 text-gray-400" />
                    <span className="truncate">{quote.email}</span>
                  </a>
                  <a
                    href={`tel:${quote.phone}`}
                    className="flex items-center gap-1.5 text-gray-600 hover:text-gray-900 transition-colors flex-shrink-0"
                  >
                    <IconPhone className="h-4 w-4 text-gray-400" />
                    <span>{quote.phone}</span>
                  </a>
                </div>

                {/* Message area - always visible for consistent height */}
                <div className="mb-3">
                  {quote.message ? (
                    <button
                      onClick={() => setExpandedMessage(showMessage ? null : quote.id)}
                      className="w-full text-left cursor-pointer"
                    >
                      <div className={`bg-gray-50 rounded-lg px-3 py-2 border border-gray-100 ${showMessage ? "" : "hover:bg-gray-100"} transition-colors`}>
                        <div className="flex items-center gap-1.5 text-xs font-medium text-gray-500 mb-1">
                          <IconMessage className="h-3.5 w-3.5" />
                          Mensaje
                        </div>
                        <p className={`text-sm text-gray-700 ${showMessage ? "whitespace-pre-wrap" : "line-clamp-2"}`}>
                          {quote.message}
                        </p>
                      </div>
                    </button>
                  ) : (
                    <div className="bg-gray-50/50 rounded-lg px-3 py-2 border border-dashed border-gray-200">
                      <div className="flex items-center gap-1.5 text-xs font-medium text-gray-400">
                        <IconMessage className="h-3.5 w-3.5" />
                        Sin mensaje
                      </div>
                      <p className="text-sm text-gray-400 italic mt-1">
                        El cliente no dejó comentarios
                      </p>
                    </div>
                  )}
                </div>

                {/* Footer: date + actions */}
                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                  <span className="text-xs text-gray-400 font-medium">
                    {formatDate(quote.created_at)}
                  </span>
                  
                  <div className="flex items-center gap-2">
                    {/* Status selector */}
                    <Select
                      value={quote.status}
                      onValueChange={(value) =>
                        updateStatus(
                          quote.id,
                          value as "pending" | "contacted" | "completed" | "cancelled"
                        )
                      }
                      disabled={isLoading}
                    >
                      <SelectTrigger className="w-[140px] h-8 text-xs border-gray-200 bg-gray-50 hover:bg-gray-100">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pending">
                          <div className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-amber-500" />
                            Pendiente
                          </div>
                        </SelectItem>
                        <SelectItem value="contacted">
                          <div className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-sky-500" />
                            Contactada
                          </div>
                        </SelectItem>
                        <SelectItem value="completed">
                          <div className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-emerald-500" />
                            Completada
                          </div>
                        </SelectItem>
                        <SelectItem value="cancelled">
                          <div className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-gray-400" />
                            Cancelada
                          </div>
                        </SelectItem>
                      </SelectContent>
                    </Select>

                    {/* Quick actions */}
                    <div className="flex items-center gap-1">
                      <a
                        href={`https://wa.me/${quote.phone.replace(/\D/g, "")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white transition-colors shadow-sm"
                        title="WhatsApp"
                      >
                        <IconBrandWhatsapp className="h-4 w-4" />
                      </a>
                      <a
                        href={`mailto:${quote.email}`}
                        className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-blue-500 hover:bg-blue-600 text-white transition-colors shadow-sm"
                        title="Email"
                      >
                        <IconMail className="h-4 w-4" />
                      </a>
                    </div>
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
