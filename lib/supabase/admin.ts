import { createClient, SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "./types";

/**
 * Cliente Supabase con Service Role Key
 * 
 * ⚠️ SOLO para uso en el servidor (API routes, Server Actions)
 * ⚠️ Bypassea RLS completamente - usar con cuidado
 * ⚠️ Nunca exponer en el cliente
 * 
 * Casos de uso:
 * - Operaciones públicas que necesitan escribir en tablas con RLS (ej: quotes)
 * - Operaciones administrativas del backend
 */

let adminClient: SupabaseClient<Database> | null = null;

export function createAdminClient(): SupabaseClient<Database> {
  if (adminClient) {
    return adminClient;
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !serviceRoleKey) {
    throw new Error("Missing Supabase admin credentials");
  }

  adminClient = createClient<Database>(supabaseUrl, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });

  return adminClient;
}

