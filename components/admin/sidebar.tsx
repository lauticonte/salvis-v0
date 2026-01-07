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
    <>
      {/* Logo */}
      <div className="flex h-20 shrink-0 items-center px-6 py-4 mt-2 border-b border-slate-700">
        <Link href="/admin">
          <Image
            src="/RGB-Blanco-Completo-SVG.svg"
            alt="Salvis"
            width={1200}
            height={1800}
            className="h-16 px-4 mb-4 w-auto"
          />
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-1">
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
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                isActive
                  ? "bg-cyan-600 text-white"
                  : "text-slate-300 hover:bg-slate-700 hover:text-white"
              )}
            >
              <item.icon className="h-5 w-5" />
              {item.name}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="border-t border-slate-700 p-4 space-y-3">
        {/* Link to main site */}
        <Link
          href="/"
          className="flex items-center gap-3 px-3 py-2 text-sm text-slate-400 hover:text-white transition-colors"
        >
          <IconHome className="h-5 w-5" />
          Ver sitio
        </Link>

        {/* User info */}
        {user && (
          <div className="flex items-center gap-3 px-3 py-2">
            <div className="w-8 h-8 bg-slate-600 rounded-full flex items-center justify-center">
              <IconUser className="h-4 w-4 text-slate-300" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-white truncate">{user.email}</p>
              <p className="text-xs text-slate-400">Administrador</p>
            </div>
          </div>
        )}

        {/* Sign out */}
        <Button
          variant="ghost"
          onClick={handleSignOut}
          className="w-full justify-start text-slate-400 hover:text-white hover:bg-slate-700"
        >
          <IconLogout className="h-5 w-5 mr-3" />
          Cerrar sesión
        </Button>
      </div>
    </>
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
      <div className="hidden lg:fixed lg:inset-y-0 lg:z-40 lg:flex lg:w-64 lg:flex-col">
        <div className="flex flex-col flex-grow bg-slate-800">
          <SidebarContent />
        </div>
      </div>

      {/* Spacer for mobile */}
      <div className="h-16 lg:hidden" />
    </>
  );
}

