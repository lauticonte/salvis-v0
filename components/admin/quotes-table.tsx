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
} from "@tabler/icons-react";
import type { Quote } from "@/lib/supabase/types";

interface QuotesTableProps {
  quotes: Quote[];
  initialStatusFilter?: string;
}

const statusConfig = {
  pending: {
    label: "Pendiente",
    color: "bg-orange-100 text-orange-800 border-orange-200",
    icon: IconClock,
  },
  contacted: {
    label: "Contactada",
    color: "bg-cyan-100 text-cyan-800 border-cyan-200",
    icon: IconCheck,
  },
  completed: {
    label: "Completada",
    color: "bg-green-100 text-green-800 border-green-200",
    icon: IconCheck,
  },
  cancelled: {
    label: "Cancelada",
    color: "bg-red-100 text-red-800 border-red-200",
    icon: IconX,
  },
};

const insuranceTypeLabels: Record<string, string> = {
  auto: "Automotores",
  hogar: "Hogar",
  vida: "Vida",
  cauciones: "Cauciones",
  comercio: "Comercio / PYME",
  viajero: "Viajero",
  otros: "Otros",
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

  const refreshQuotes = async () => {
    setIsRefreshing(true);
    
    // Construir query basado en filtro actual
    let query = supabase.from("quotes").select("*");
    if (statusFilter !== "all") {
      query = query.eq("status", statusFilter);
    }
    
    const { data, error } = await query.order("created_at", { ascending: false });
    
    if (!error && data) {
      setQuotes(data);
    }
    
    // También refrescar los datos del servidor (para las estadísticas)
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
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status: newStatus }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Error al actualizar el estado");
      }

      const result = await response.json();
      
      if (result.success && result.data) {
        setQuotes(
          quotes.map((q) =>
            q.id === id ? { ...q, status: newStatus as Quote["status"] } : q
          )
        );
      }
    } catch (error) {
      // Error silencioso - el usuario puede intentar nuevamente
      // En producción, considerar integrar un sistema de logging del lado del cliente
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

    const isToday =
      date.toDateString() === today.toDateString();
    const isYesterday =
      date.toDateString() === yesterday.toDateString();

    if (isToday) {
      return `Hoy, ${date.toLocaleTimeString("es-AR", {
        hour: "2-digit",
        minute: "2-digit",
      })}`;
    }

    if (isYesterday) {
      return `Ayer, ${date.toLocaleTimeString("es-AR", {
        hour: "2-digit",
        minute: "2-digit",
      })}`;
    }

    return new Intl.DateTimeFormat("es-AR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date);
  };

  if (quotes.length === 0) {
    return (
      <div className="p-16 text-center bg-white rounded-lg border border-gray-200">
        <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <IconShield className="h-10 w-10 text-gray-400" />
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">
          No hay cotizaciones
        </h3>
        <p className="text-gray-500 text-base max-w-md mx-auto">
          {statusFilter !== "all"
            ? "No hay cotizaciones con este estado. Intentá cambiar el filtro."
            : "Aún no se han recibido solicitudes de cotización."}
        </p>
      </div>
    );
  }

  return (
    <div className="p-6">
      {/* Filters */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div className="flex items-center gap-4">
          <Select value={statusFilter} onValueChange={handleStatusFilterChange}>
            <SelectTrigger className="w-[200px] h-10 border-gray-300">
              <SelectValue placeholder="Filtrar por estado" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos los estados</SelectItem>
              <SelectItem value="pending">Pendientes</SelectItem>
              <SelectItem value="contacted">Contactadas</SelectItem>
              <SelectItem value="completed">Completadas</SelectItem>
              <SelectItem value="cancelled">Canceladas</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-gray-700">
            {quotes.length} {quotes.length === 1 ? "cotización" : "cotizaciones"}
          </span>
          <Button
            variant="outline"
            size="sm"
            onClick={refreshQuotes}
            disabled={isRefreshing}
            className="h-9 px-3 border-gray-300 bg-white hover:bg-gray-50 hover:border-gray-400 text-gray-700 hover:text-gray-900 cursor-pointer transition-all"
          >
            <IconRefresh className={`h-4 w-4 mr-2 ${isRefreshing ? "animate-spin" : ""}`} />
            {isRefreshing ? "Actualizando..." : "Actualizar"}
          </Button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto overflow-y-visible rounded-lg border border-gray-200 bg-white">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left py-4 px-6 text-xs font-bold text-gray-700 uppercase tracking-wider">
                Cliente
              </th>
              <th className="text-left py-4 px-6 text-xs font-bold text-gray-700 uppercase tracking-wider">
                Tipo de Seguro
              </th>
              <th className="text-left py-4 px-6 text-xs font-bold text-gray-700 uppercase tracking-wider">
                Contacto
              </th>
              <th className="text-left py-4 px-6 text-xs font-bold text-gray-700 uppercase tracking-wider">
                Fecha
              </th>
              <th className="text-left py-4 px-6 text-xs font-bold text-gray-700 uppercase tracking-wider">
                Estado
              </th>
              <th className="text-right py-4 px-6 text-xs font-bold text-gray-700 uppercase tracking-wider">
                Acciones
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {quotes.map((quote) => {
              const status = statusConfig[quote.status];
              const StatusIcon = status.icon;
              const isLoading = loadingId === quote.id;

              return (
                <tr
                  key={quote.id}
                  className="hover:bg-gray-50/50 transition-colors"
                >
                  <td className="py-5 px-6">
                    <div className="font-semibold text-gray-900 text-base">
                      {quote.name}
                    </div>
                    {quote.location && (
                      <div className="text-sm text-gray-500 flex items-center gap-1.5 mt-1.5">
                        <IconMapPin className="h-3.5 w-3.5" />
                        {quote.location}
                      </div>
                    )}
                  </td>
                  <td className="py-5 px-6">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                        <IconShield className="h-4 w-4 text-blue-600" />
                      </div>
                      <span className="text-sm font-medium text-gray-800">
                        {insuranceTypeLabels[quote.insurance_type] ||
                          quote.insurance_type}
                      </span>
                    </div>
                  </td>
                  <td className="py-5 px-6">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm">
                        <IconMail className="h-4 w-4 text-gray-400 flex-shrink-0" />
                        <a
                          href={`mailto:${quote.email}`}
                          className="text-gray-700 hover:text-blue-600 hover:underline font-medium truncate max-w-[200px]"
                        >
                          {quote.email}
                        </a>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <IconPhone className="h-4 w-4 text-gray-400 flex-shrink-0" />
                        <a
                          href={`https://wa.me/${quote.phone.replace(/\D/g, "")}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-700 hover:text-green-600 hover:underline font-medium"
                        >
                          {quote.phone}
                        </a>
                      </div>
                    </div>
                  </td>
                  <td className="py-5 px-6">
                    <div className="text-sm text-gray-600 font-medium">
                      {formatDate(quote.created_at)}
                    </div>
                  </td>
                  <td className="py-5 px-6">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border-2 ${status.color}`}
                    >
                      <StatusIcon className="h-3.5 w-3.5" />
                      {status.label}
                    </span>
                  </td>
                  <td className="py-5 px-6">
                    <div className="flex items-center justify-end gap-3">
                      {/* Select para cambiar estado */}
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
                        <SelectTrigger className="w-[140px] h-9 text-xs font-medium border-gray-300">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="pending">
                            <div className="flex items-center gap-2">
                              <div className="w-2 h-2 rounded-full bg-orange-500" />
                              Pendiente
                            </div>
                          </SelectItem>
                          <SelectItem value="contacted">
                            <div className="flex items-center gap-2">
                              <div className="w-2 h-2 rounded-full bg-cyan-500" />
                              Contactada
                            </div>
                          </SelectItem>
                          <SelectItem value="completed">
                            <div className="flex items-center gap-2">
                              <div className="w-2 h-2 rounded-full bg-green-500" />
                              Completada
                            </div>
                          </SelectItem>
                          <SelectItem value="cancelled">
                            <div className="flex items-center gap-2">
                              <div className="w-2 h-2 rounded-full bg-red-500" />
                              Cancelada
                            </div>
                          </SelectItem>
                        </SelectContent>
                      </Select>

                      {/* Botones de acción rápida */}
                      <div className="flex items-center gap-1">
                        <a
                          href={`https://wa.me/${quote.phone.replace(/\D/g, "")}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-green-500 hover:bg-green-600 text-white transition-colors"
                          title="Contactar por WhatsApp"
                        >
                          <IconPhone className="h-4 w-4" />
                        </a>
                        <a
                          href={`mailto:${quote.email}`}
                          className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-blue-500 hover:bg-blue-600 text-white transition-colors"
                          title="Enviar email"
                        >
                          <IconMail className="h-4 w-4" />
                        </a>
                        <div className="relative group">
                          <button
                            className={`inline-flex items-center justify-center w-9 h-9 rounded-lg transition-colors ${
                              quote.message
                                ? "bg-indigo-500 hover:bg-indigo-600 text-white cursor-pointer"
                                : "bg-gray-100 text-gray-300 cursor-not-allowed"
                            }`}
                            title={quote.message ? "" : "Sin mensaje"}
                            disabled={!quote.message}
                          >
                            <IconMessage className="h-4 w-4" />
                          </button>
                          {/* Tooltip con el mensaje - posicionado a la izquierda para no cortarse */}
                          {quote.message && (
                            <div className="absolute top-1/2 right-full -translate-y-1/2 mr-3 hidden group-hover:block z-[100]">
                              <div className="bg-gray-900 text-white text-sm rounded-lg py-3 px-4 w-64 shadow-xl">
                                <p className="font-semibold text-xs text-gray-400 uppercase tracking-wide mb-2">Mensaje</p>
                                <p className="whitespace-pre-wrap break-words leading-relaxed">{quote.message}</p>
                              </div>
                              {/* Flecha apuntando a la derecha */}
                              <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/2 rotate-45 w-3 h-3 bg-gray-900" />
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

