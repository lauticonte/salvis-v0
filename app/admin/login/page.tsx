import { LoginForm } from "@/components/auth/login-form";
import Image from "next/image";
import Link from "next/link";
import { IconShield } from "@tabler/icons-react";

export default function AdminLoginPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex flex-col">
      {/* Header */}
      <header className="p-6">
        <Link href="/">
          <Image
            src="/RGB-Blanco-Completo-SVG.svg"
            alt="Salvis Organización de Seguros"
            width={1695}
            height={672}
            className="h-12 w-auto"
          />
        </Link>
      </header>

      {/* Content */}
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-2xl shadow-2xl p-8">
            {/* Icon */}
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-slate-700 to-slate-900 rounded-2xl flex items-center justify-center shadow-lg">
                <IconShield className="h-8 w-8 text-white" />
              </div>
            </div>

            {/* Title */}
            <div className="text-center mb-8">
              <h1 className="text-2xl font-bold text-gray-900 mb-2">
                Panel de Administración
              </h1>
              <p className="text-gray-600">
                Acceso exclusivo para administradores
              </p>
            </div>

            {/* Form */}
            <LoginForm isAdmin />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="p-6 text-center text-white/60 text-sm">
        © {new Date().getFullYear()} Salvis Organización de Seguros. Todos los
        derechos reservados.
      </footer>
    </div>
  );
}

