"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/components/auth/auth-provider";
import { Button } from "@/components/ui/button";
import {
  IconLayoutDashboard,
  IconGift,
  IconFileText,
  IconLogout,
  IconMenu2,
  IconX,
  IconHome,
  IconUser,
} from "@tabler/icons-react";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "Dashboard", href: "/admin", icon: IconLayoutDashboard },
  { name: "Beneficios", href: "/admin/beneficios", icon: IconGift },
  { name: "Cotizaciones", href: "/admin/cotizaciones", icon: IconFileText },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const { user, signOut } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSignOut = async () => {
    try {
      await signOut();
      // Forzar recarga completa para limpiar estado de auth
      window.location.replace("/");
    } catch (error) {
      console.error("Error al cerrar sesión:", error);
      // Intentar redirigir de todas formas
      window.location.replace("/");
    }
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="flex items-center justify-center h-20 px-3 border-b border-slate-700/50">
        <Link href="/admin" className="block">
          <Image
            src="/logo-icon-w.png"
            alt="Salvis"
            width={120}
            height={48}
            className="h-14 w-auto"
          />
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navigation.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href !== "/admin" && pathname.startsWith(item.href));

          return (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className={cn(
                "flex items-center gap-2.5 px-3 py-2 rounded-md text-sm font-medium transition-all",
                isActive
                  ? "bg-cyan-500/90 text-white shadow-sm"
                  : "text-slate-300 hover:bg-slate-700/70 hover:text-white"
              )}
            >
              <item.icon className="h-[18px] w-[18px] flex-shrink-0" />
              <span className="truncate">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="border-t border-slate-700/50 p-3">
        {/* User card */}
        {user && (
          <div className="mb-3 p-2.5 rounded-lg bg-gradient-to-r from-slate-700/50 to-slate-700/30">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-cyan-500/20 flex items-center justify-center">
                <IconUser className="h-4 w-4 text-cyan-400" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate leading-tight">
                  {user.email?.split("@")[0]}
                </p>
                <p className="text-[11px] text-slate-400 leading-tight">Administrador</p>
              </div>
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="space-y-1">
          <Link
            href="/"
            className="flex items-center gap-2 px-2.5 py-1.5 text-xs text-slate-400 hover:text-white rounded transition-colors"
          >
            <IconHome className="h-4 w-4" />
            <span>Ver sitio</span>
          </Link>

          <button
            onClick={handleSignOut}
            className="w-full flex items-center gap-2 px-2.5 py-1.5 text-xs text-red-400 hover:text-red-200 hover:bg-red-500/10 rounded transition-colors cursor-pointer"
          >
            <IconLogout className="h-4 w-4" />
            <span>Cerrar sesión</span>
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile menu button */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-40 bg-slate-800 border-b border-slate-700">
        <div className="flex items-center justify-between px-4 h-16">
          <Link href="/admin">
            <Image
              src="/RGB-Blanco-Completo-SVG.svg"
              alt="Salvis"
              width={1695}
              height={672}
              className="h-8 w-auto"
            />
          </Link>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-white hover:bg-slate-700"
          >
            {mobileMenuOpen ? (
              <IconX className="h-6 w-6" />
            ) : (
              <IconMenu2 className="h-6 w-6" />
            )}
          </Button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <>
          <div
            className="lg:hidden fixed inset-0 z-30 bg-black/50"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="lg:hidden fixed top-16 left-0 bottom-0 z-40 w-64 bg-slate-800 flex flex-col">
            <SidebarContent />
          </div>
        </>
      )}

      {/* Desktop sidebar */}
      <div className="hidden lg:fixed lg:inset-y-0 lg:z-40 lg:flex lg:w-44 lg:flex-col">
        <div className="flex flex-col h-full bg-slate-800 border-r border-slate-700/50">
          <SidebarContent />
        </div>
      </div>

      {/* Spacer for mobile */}
      <div className="h-16 lg:hidden" />
    </>
  );
}

