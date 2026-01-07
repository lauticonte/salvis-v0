import { createBrowserClient } from "@supabase/ssr";
import type { Database } from "./types";

const isProduction = process.env.NODE_ENV === "production";

export function createClient() {
  return createBrowserClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookieOptions: {
        // Configuración de cookies para producción en salvis.ar
        secure: isProduction,
        sameSite: "lax" as const,
        path: "/",
      },
    }
  );
}

