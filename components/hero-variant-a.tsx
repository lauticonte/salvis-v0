"use client";

import type React from "react";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  MessageCircle,
  Shield,
  Users,
  TrendingUp,
  Star,
  CheckCircle,
} from "lucide-react";

export function HeroVariantA() {
  const [formData, setFormData] = useState({
    insuranceType: "",
    phone: "",
    city: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Track GA4 event
    if (typeof window !== "undefined" && (window as any).gtag) {
      (window as any).gtag("event", "click_cta_hero", {
        event_category: "engagement",
        event_label: "mini_form_submit",
      });
    }
    // Scroll to full form
    document.getElementById("cotizar")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleWhatsAppClick = () => {
    if (typeof window !== "undefined" && (window as any).gtag) {
      (window as any).gtag("event", "click_whatsapp_hero", {
        event_category: "engagement",
        event_label: "whatsapp_cta",
      });
    }
  };

  return (
    <section className="relative min-h-[70vh] md:min-h-[85vh] flex items-center overflow-hidden pt-16 bg-white">
      <div className="absolute inset-0 bg-gradient-to-br from-[#002840] via-[#003B55] to-[#111827]" />

      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-br from-cyan-400/20 to-transparent rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-teal-400/15 to-transparent rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h60v60H0z' fill='none'/%3E%3Cpath d='M0 0h1v60H0zM0 0h60v1H0z' fill='%23fff'/%3E%3C/svg%3E")`,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="container mx-auto px-4 py-12 md:py-16 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center max-w-7xl mx-auto">
          {/* Left Column: Content */}
          <div className="text-center lg:text-left text-white">
            <h1
              className="font-bold mb-4 md:mb-6 text-balance leading-[1.15] tracking-tight"
              style={{
                fontSize: "clamp(36px, 7vw, 58px)",
                textShadow: "0 2px 20px rgba(0,0,0,0.3)",
              }}
            >
              Encontrá tu seguro ideal{" "}
              <span className="text-cyan-300">en minutos</span>
            </h1>

            {/* Eyebrow badges */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-2 mb-6">
              <span className="inline-flex items-center gap-1.5 bg-white/15 backdrop-blur-md rounded-full px-2.5 py-2 sm:text-sm text-[10px] font-semibold border border-white/30 shadow-lg">
                <Users className="w-3.5 h-3.5" />
                +15 Compañías
              </span>
              <span className="inline-flex items-center gap-1.5 bg-white/15 backdrop-blur-md rounded-full px-2.5 py-2 sm:text-sm text-[10px] font-semibold border border-white/30 shadow-lg">
                <Shield className="w-3.5 h-3.5" />
                10 años
              </span>
              <span className="inline-flex items-center gap-1.5 bg-white/15 backdrop-blur-md rounded-full px-2.5 py-2 sm:text-sm text-[10px] font-semibold border border-white/30 shadow-lg">
                <TrendingUp className="w-3.5 h-3.5" />
                Mejores Precios
              </span>
            </div>

            <p
              className="text-white/95 mb-6 md:mb-8 leading-relaxed max-w-[60ch] mx-auto lg:mx-0"
              style={{
                fontSize: "clamp(16px, 2.2vw, 19px)",
                textShadow: "0 1px 10px rgba(0,0,0,0.2)",
              }}
            >
              Comparamos aseguradoras para que elijas la
              mejor cobertura al precio más competitivo.
            </p>

            {/* CTAs - Desktop */}
            <div className="hidden lg:flex gap-4 mb-8">
              <Button
                size="lg"
                onClick={() =>
                  document
                    .getElementById("cotizar")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="bg-white text-[var(--brand-900)] hover:bg-cyan-50 font-bold h-12 px-8 shadow-xl transition-all hover:scale-105 hover:shadow-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Cotizar gratis
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="border-2 border-white/80 text-white hover:bg-white hover:text-[var(--brand-900)] font-bold h-12 px-8 bg-white/10 backdrop-blur-md transition-all hover:scale-105 hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <a
                  href="https://wa.me/5491122464001?text=Hola,%20quiero%20cotizar%20mi%20seguro"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleWhatsAppClick}
                >
                  <MessageCircle className="mr-2 h-5 w-5" />
                  WhatsApp
                </a>
              </Button>
            </div>

            {/* Trust indicators */}
            <div className="flex flex-wrap justify-center lg:justify-start items-center gap-4 text-sm text-white/90">
              <div className="flex items-center gap-1.5 font-medium">
                <Star className="w-4 h-4 text-yellow-300 fill-yellow-300" />
                <span>5,000+ clientes</span>
              </div>
              <div className="w-px h-4 bg-white/40" />
              <div className="flex items-center gap-1.5 font-medium">
                <CheckCircle className="w-4 h-4 text-cyan-300" />
                <span>Atención a Medida</span>
              </div>
              <div className="w-px h-4 bg-white/40 hidden sm:block" />
              <div className="hidden sm:flex items-center gap-1.5 font-medium">
                <Shield className="w-4 h-4 text-cyan-300" />
                <span>Sin compromiso</span>
              </div>
            </div>
          </div>

          {/* Right Column: Mini Form */}
          <div className="w-full max-w-md mx-auto lg:mx-0">
            <div
              className="bg-white rounded-2xl p-6 md:p-8 shadow-2xl backdrop-blur-sm border border-white/20"
              style={{ boxShadow: "0 20px 60px rgba(0,0,0,0.3)" }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--brand-900)] to-[var(--brand-700)] flex items-center justify-center">
                  <Shield className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-[var(--text-900)]">
                    Cotizá ahora
                  </h2>
                  <p className="text-sm text-[var(--text-600)]">
                    Respuesta en menos de 2 minutos
                  </p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label
                    htmlFor="insuranceType"
                    className="text-[var(--text-900)] font-semibold mb-2 block"
                  >
                    Tipo de seguro
                  </Label>
                  <Select
                    value={formData.insuranceType}
                    onValueChange={(value) =>
                      setFormData({ ...formData, insuranceType: value })
                    }
                    required
                  >
                    <SelectTrigger
                      id="insuranceType"
                      className="h-12 border-2 border-[var(--brand-200)] focus:border-[var(--brand-900)] focus:ring-2 focus:ring-[var(--brand-900)]/20 rounded-xl"
                    >
                      <SelectValue placeholder="Seleccioná un tipo" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="auto">Automotor</SelectItem>
                      <SelectItem value="hogar">Hogar</SelectItem>
                      <SelectItem value="caucion">Caución</SelectItem>
                      <SelectItem value="pyme">PYME</SelectItem>
                      <SelectItem value="vida">Vida</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label
                    htmlFor="phone"
                    className="text-[var(--text-900)] font-semibold mb-2 block"
                  >
                    Teléfono / WhatsApp
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+54 9 11 1234-5678"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    required
                    className="h-12 border-2 border-[var(--brand-200)] focus:border-[var(--brand-900)] focus:ring-2 focus:ring-[var(--brand-900)]/20 rounded-xl"
                  />
                </div>

                <div>
                  <Label
                    htmlFor="city"
                    className="text-[var(--text-900)] font-semibold mb-2 block"
                  >
                    Ciudad
                  </Label>
                  <Input
                    id="city"
                    type="text"
                    placeholder="Buenos Aires"
                    value={formData.city}
                    onChange={(e) =>
                      setFormData({ ...formData, city: e.target.value })
                    }
                    required
                    className="h-12 border-2 border-[var(--brand-200)] focus:border-[var(--brand-900)] focus:ring-2 focus:ring-[var(--brand-900)]/20 rounded-xl"
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-gradient-to-r from-[var(--brand-900)] to-[var(--brand-700)] hover:from-[var(--brand-700)] hover:to-[var(--brand-900)] text-white font-bold h-12 rounded-xl transition-all hover:scale-[1.02] hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-900)]"
                >
                  Obtener cotización gratis
                </Button>
              </form>

              <div className="mt-4 pt-4 border-t border-gray-200 text-center">
                <p className="text-xs text-[var(--text-600)]">
                  O escribinos directamente por{" "}
                  <a
                    href="https://wa.me/5491122464001?text=Hola,%20quiero%20cotizar%20mi%20seguro"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleWhatsAppClick}
                    className="text-[var(--brand-900)] font-semibold hover:underline inline-flex items-center gap-1"
                  >
                    <MessageCircle className="w-3 h-3" />
                    WhatsApp
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
