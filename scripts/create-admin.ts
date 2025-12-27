/**
 * Script para crear un usuario administrador
 * 
 * Uso:
 * 1. Asegúrate de tener las variables de entorno configuradas
 * 2. Ejecuta: npx tsx scripts/create-admin.ts
 * 3. Ingresa el email y contraseña cuando se te solicite
 */

import { createClient } from "@supabase/supabase-js";
import * as readline from "readline";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  console.error("❌ Error: Necesitas configurar las variables de entorno:");
  console.error("   - NEXT_PUBLIC_SUPABASE_URL");
  console.error("   - SUPABASE_SERVICE_ROLE_KEY (obtener desde Supabase Dashboard > Settings > API)");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
  },
});

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function question(prompt: string): Promise<string> {
  return new Promise((resolve) => {
    rl.question(prompt, (answer) => {
      resolve(answer);
    });
  });
}

async function createAdmin() {
  console.log("\n🔐 Crear Usuario Administrador para Salvis\n");

  const email = await question("Email del administrador: ");
  const password = await question("Contraseña (mínimo 6 caracteres): ");
  const fullName = await question("Nombre completo (opcional): ");

  if (!email || !password) {
    console.error("❌ Email y contraseña son requeridos");
    rl.close();
    process.exit(1);
  }

  if (password.length < 6) {
    console.error("❌ La contraseña debe tener al menos 6 caracteres");
    rl.close();
    process.exit(1);
  }

  console.log("\n⏳ Creando usuario...");

  // Create user with admin role
  const { data: authData, error: authError } =
    await supabase.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
      user_metadata: {
        role: "admin",
        full_name: fullName || "",
      },
    });

  if (authError) {
    console.error("❌ Error al crear usuario:", authError.message);
    rl.close();
    process.exit(1);
  }

  // Update profile to admin role (in case trigger didn't work)
  if (authData.user) {
    const { error: profileError } = await supabase
      .from("profiles")
      .update({ role: "admin", full_name: fullName || "" })
      .eq("id", authData.user.id);

    if (profileError) {
      console.warn("⚠️ Advertencia al actualizar perfil:", profileError.message);
    }
  }

  console.log("\n✅ Usuario administrador creado exitosamente!");
  console.log("   Email:", email);
  console.log("\n📍 Ahora podés ingresar al panel de admin en:");
  console.log("   http://localhost:3001/admin/login");

  rl.close();
}

createAdmin().catch(console.error);

