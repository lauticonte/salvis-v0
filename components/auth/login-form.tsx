"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { IconMail, IconLock, IconLoader2, IconAlertCircle } from "@tabler/icons-react";

interface LoginFormProps {
  redirectTo?: string;
  isAdmin?: boolean;
}

export function LoginForm({ redirectTo, isAdmin = false }: LoginFormProps) {
  const supabase = createClient();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [mode, setMode] = useState<"login" | "register">("login");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      if (mode === "login") {
        const { data: authData, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) throw error;

        // If admin login, verify admin role
        if (isAdmin && authData.user) {
          const { data: profile } = await supabase
            .from("profiles")
            .select("role")
            .eq("id", authData.user.id)
            .single();

          if (!profile || (profile as { role: string }).role !== "admin") {
            await supabase.auth.signOut();
            throw new Error(
              "No tenés permisos de administrador. Contactá al administrador del sistema."
            );
          }
        }

        // Wait for session to be established and cookies to be set
        // This is important for production environments
        let sessionEstablished = false;
        const { data: { subscription } } = supabase.auth.onAuthStateChange(
          (event) => {
            if (event === "SIGNED_IN") {
              sessionEstablished = true;
              subscription.unsubscribe();
            }
          }
        );

        // Wait a bit for the session to be established
        // Check session status directly as well
        const maxWaitTime = 2000;
        const checkInterval = 100;
        let waited = 0;

        while (waited < maxWaitTime && !sessionEstablished) {
          const { data: { session } } = await supabase.auth.getSession();
          if (session) {
            sessionEstablished = true;
            break;
          }
          await new Promise((resolve) => setTimeout(resolve, checkInterval));
          waited += checkInterval;
        }

        subscription.unsubscribe();

        // Small additional delay to ensure cookies are set
        await new Promise((resolve) => setTimeout(resolve, 200));

        // Use window.location.href instead of router.push to ensure full page reload
        // This ensures cookies are properly set in production
        const redirectPath = redirectTo || (isAdmin ? "/admin" : "/beneficios");
        window.location.href = redirectPath;
      } else {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              role: "client",
            },
          },
        });

        if (error) throw error;

        // Show success message for registration
        setError(null);
        alert("¡Registro exitoso! Por favor, verifica tu email.");
        setMode("login");
        setIsLoading(false);
        return;
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Ocurrió un error inesperado"
      );
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="flex items-center gap-2 p-3 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg">
          <IconAlertCircle className="h-4 w-4 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="space-y-2">
        <Label htmlFor="email" className="text-gray-700">
          Email
        </Label>
        <div className="relative">
          <IconMail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          <Input
            id="email"
            type="email"
            placeholder="tu@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="pl-10 h-12 bg-white border-gray-200 focus:border-cyan-500 focus:ring-cyan-500"
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="password" className="text-gray-700">
          Contraseña
        </Label>
        <div className="relative">
          <IconLock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          <Input
            id="password"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="pl-10 h-12 bg-white border-gray-200 focus:border-cyan-500 focus:ring-cyan-500"
            required
            minLength={6}
          />
        </div>
      </div>

      <Button
        type="submit"
        disabled={isLoading}
        className="w-full h-12 bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-500 hover:to-teal-500 text-white font-semibold shadow-lg hover:shadow-xl transition-all"
      >
        {isLoading ? (
          <>
            <IconLoader2 className="mr-2 h-5 w-5 animate-spin" />
            {mode === "login" ? "Iniciando sesión..." : "Registrando..."}
          </>
        ) : mode === "login" ? (
          "Iniciar sesión"
        ) : (
          "Crear cuenta"
        )}
      </Button>

      {!isAdmin && (
        <div className="text-center">
          <button
            type="button"
            onClick={() => setMode(mode === "login" ? "register" : "login")}
            className="text-sm text-cyan-600 hover:text-cyan-700 font-medium"
          >
            {mode === "login"
              ? "¿No tenés cuenta? Registrate"
              : "¿Ya tenés cuenta? Iniciá sesión"}
          </button>
        </div>
      )}
    </form>
  );
}

