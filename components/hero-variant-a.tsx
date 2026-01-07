"use client";

import type React from "react";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  IconBrandWhatsapp,
  IconShield,
  IconUsers,
  IconTrendingUp,
  IconStar,
  IconCircleCheck,
  IconContract,
  IconLoader2,
  IconArrowRight,
} from "@tabler/icons-react";

export function HeroVariantA() {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isIframeLoaded, setIsIframeLoaded] = useState(false);
  const [minTimeElapsed, setMinTimeElapsed] = useState(false);

  // El iframe se muestra solo cuando AMBAS condiciones se cumplen
  const showIframe = isIframeLoaded && minTimeElapsed;

  const handleWhatsAppClick = () => {
    if (typeof window !== "undefined" && (window as any).gtag) {
      (window as any).gtag("event", "click_whatsapp_hero", {
        event_category: "engagement",
        event_label: "whatsapp_cta",
      });
    }
  };

  // Tiempo mínimo de carga (2 segundos)
  useEffect(() => {
    const timer = setTimeout(() => {
      setMinTimeElapsed(true);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Intentar ocultar el span con clase "legal" que contiene el texto promocional
    const iframe = iframeRef.current;
    if (iframe) {
      const handleLoad = () => {
        try {
          // Intentar acceder al contenido del iframe
          const iframeDoc = iframe.contentDocument || iframe.contentWindow?.document;
          if (iframeDoc) {
            // Buscar y ocultar el span con clase "legal"
            const legalSpan = iframeDoc.querySelector("span.legal") || 
                             iframeDoc.querySelector(".legal") ||
                             iframeDoc.querySelector("[class*='legal']");
            
            if (legalSpan) {
              (legalSpan as HTMLElement).style.display = "none";
              (legalSpan as HTMLElement).style.visibility = "hidden";
              (legalSpan as HTMLElement).style.height = "0";
              (legalSpan as HTMLElement).style.overflow = "hidden";
              (legalSpan as HTMLElement).style.margin = "0";
              (legalSpan as HTMLElement).style.padding = "0";
            }

            // También intentar ocultar el contenedor padre si existe
            const containerDiv = iframeDoc.querySelector(".container.mb-2") || 
                                iframeDoc.querySelector(".mb-2.container");
            if (containerDiv && containerDiv.contains(legalSpan || null)) {
              (containerDiv as HTMLElement).style.display = "none";
            }

            // Inyectar CSS global para ocultar el span.legal
            const style = iframeDoc.createElement("style");
            style.textContent = `
              span.legal,
              .legal,
              [class*="legal"] {
                display: none !important;
                visibility: hidden !important;
                height: 0 !important;
                overflow: hidden !important;
                margin: 0 !important;
                padding: 0 !important;
                line-height: 0 !important;
                font-size: 0 !important;
              }
            `;
            iframeDoc.head.appendChild(style);

            // Buscar la sección del formulario y hacer scroll
            const contactSection = iframeDoc.getElementById("contactSection") || 
                                   iframeDoc.querySelector("[id*='contact']") ||
                                   iframeDoc.querySelector("form");
            if (contactSection) {
              contactSection.scrollIntoView({ behavior: "smooth", block: "start" });
            }
          }
        } catch (e) {
          // Si hay error de CORS, usar técnicas de posicionamiento CSS
          console.log("No se puede acceder al contenido del iframe por políticas de seguridad. Usando posicionamiento CSS.");
        }
      };

      // Intentar múltiples veces porque el contenido puede cargar dinámicamente
      iframe.addEventListener("load", handleLoad);
      
      // También intentar después de un delay para contenido dinámico
      const timeoutId = setTimeout(() => {
        handleLoad();
      }, 1000);

      return () => {
        iframe.removeEventListener("load", handleLoad);
        clearTimeout(timeoutId);
      };
    }
  }, []);

  return (
    <section className="relative min-h-[75vh] md:min-h-[90vh] flex items-center overflow-hidden pt-20">
      {/* Fondo sólido */}
      <div className="absolute inset-0 bg-[var(--brand-900)]" />
      
      {/* Patrón de rayas diagonales */}
      <div 
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: `repeating-linear-gradient(
            -45deg,
            transparent,
            transparent 40px,
            rgba(255,255,255,0.5) 40px,
            rgba(255,255,255,0.5) 41px
          )`,
        }}
      />

      <div className="container mx-auto px-4 py-12 md:py-16 relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center max-w-7xl mx-auto">
          {/* Left Column: Content */}
          <div className="text-center lg:text-left">
            {/* Eyebrow */}
            <p 
              className="text-white/40 text-xs mb-5 tracking-wide animate-fade-in"
              style={{ animationDelay: "0.1s" }}
            >
             Organización de Seguros · Más de 10 años en el mercado
            </p>

            <h1
              className="mb-6 leading-[1.08] animate-fade-in"
              style={{
                fontSize: "clamp(34px, 5.5vw, 56px)",
                letterSpacing: "-0.025em",
                animationDelay: "0.2s",
              }}
            >
              <span className="block text-white/60 font-normal">Compará y</span>
              <span className="block text-white font-extrabold leading-tight">
                ahorrá hasta un{" "}
                <span 
                  className="relative inline-block"
                >
                  <span className="relative z-10 font-extrabold text-4xl md:text-6xl text-[#25D366]">30%</span>
                  <span 
                    className="absolute -inset-x-2 inset-y-0 bg-white/10 -skew-x-6 rounded"
                    aria-hidden="true"
                  />
                </span>
              </span>
              <span className="block text-white font-extrabold ">en tu seguro.</span>
            </h1>

            <p
              className="text-white/50 mb-8 leading-relaxed max-w-[42ch] mx-auto lg:mx-0 animate-fade-in"
              style={{ 
                fontSize: "clamp(15px, 1.8vw, 17px)",
                animationDelay: "0.3s" 
              }}
            >
              Cotizamos en más de 10 aseguradoras para encontrarte 
              la mejor cobertura al menor precio. 
              
              Confiá en profesionales.
            </p>

            {/* Stats - inline, simple
            <div 
              className="flex flex-wrap justify-center lg:justify-start gap-x-6 gap-y-2 mb-8 text-sm animate-fade-in"
              style={{ animationDelay: "0.4s" }}
            >
              <span className="text-white/40">
                <span className="text-white font-medium">5,000+</span> clientes
              </span>
              <span className="text-white/40 flex items-center gap-1">
                <IconStar className="w-3.5 h-3.5 text-white/80 fill-white/80" />
                <span className="text-white font-medium">4.9</span> opiniones
              </span>
            </div> */}

            {/* CTAs - Desktop */}
            <div 
              className="hidden gap-3 animate-fade-in"
              style={{ animationDelay: "0.5s" }}
            >
              <Button
                size="lg"
                onClick={() =>
                  document
                    .getElementById("cotizar")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="bg-white text-[#0a1628] hover:bg-white/90 font-medium h-12 px-6 rounded-lg transition-all"
              >
                Cotizar ahora
                <IconArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button
                size="lg"
                variant="ghost"
                asChild
                className="text-white/70 hover:text-white hover:bg-white/5 font-medium h-12 px-6 rounded-lg transition-all"
              >
                <a
                  href="https://wa.me/5491122464001?text=Hola,%20quiero%20cotizar%20mi%20seguro"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleWhatsAppClick}
                  className="flex items-center gap-2"
                >
                  <IconBrandWhatsapp className="h-5 w-5 text-[#25D366]" />
                  WhatsApp
                </a>
              </Button>
            </div>
          </div>

          {/* Right Column: Cotizador San Cristóbal */}
          <div 
            className="w-full max-w-md mx-auto lg:mx-0 lg:ml-auto animate-fade-in"
            style={{ animationDelay: "0.3s" }}
          >
            {/* Card simple */}
            <div className="bg-white rounded-xl overflow-hidden shadow-2xl">
              <div className="p-5">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-[var(--brand-600)] flex items-center justify-center">
                    <IconContract className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h2 className="text-base font-semibold text-gray-900">
                      Cotizá tu seguro
                    </h2>
                    <p className="text-xs text-gray-500">
                      Resultado en 2 minutos
                    </p>
                  </div>
                </div>

                {/* Cotizador San Cristóbal embebido */}
                <div 
                  className="w-full rounded-lg overflow-hidden relative bg-gray-50"
                  style={{ height: "500px" }}
                >
                  {/* Loading Skeleton */}
                  <div 
                    className={`absolute inset-0 z-10 bg-gray-50 rounded-lg transition-all duration-500 ${
                      showIframe 
                        ? "opacity-0 pointer-events-none" 
                        : "opacity-100"
                    }`}
                  >
                    <div className="h-full flex flex-col items-center justify-center">
                      {/* Simple spinner */}
                      <div className="w-8 h-8 border-2 border-gray-200 border-t-gray-600 rounded-full animate-spin mb-4" />
                      <p className="text-gray-500 text-sm">Cargando cotizador...</p>
                    </div>
                  </div>
                  
                  {/* Iframe */}
                  <iframe
                    ref={iframeRef}
                    src="https://www.sancristobal.com.ar/pas/grupo-salvis-conte-julian-tobias/cotizar"
                    className={`w-full border-0 transition-opacity duration-700 ease-out ${
                      showIframe ? "opacity-100" : "opacity-0"
                    }`}
                    style={{ 
                      height: "100%",
                      width: "100%",
                    }}
                    title="Cotizador San Cristóbal"
                    allow="clipboard-read; clipboard-write"
                    loading="lazy"
                    sandbox="allow-same-origin allow-scripts allow-forms allow-popups allow-popups-to-escape-sandbox"
                    onLoad={() => setIsIframeLoaded(true)}
                  />
                </div>

                {/* Footer del card */}
                <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-400">
                  <a
                    href="https://www.sancristobal.com.ar/pas/grupo-salvis-conte-julian-tobias/cotizar"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-gray-600 transition-colors"
                  >
                    Abrir en nueva ventana
                  </a>
                  <a
                    href="https://wa.me/5491122464001?text=Hola,%20quiero%20cotizar%20mi%20seguro"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleWhatsAppClick}
                    className="inline-flex items-center gap-1.5 text-[#25D366] hover:underline"
                  >
                    <IconBrandWhatsapp className="w-3.5 h-3.5" />
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
