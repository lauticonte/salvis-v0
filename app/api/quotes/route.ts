import { NextRequest, NextResponse } from "next/server"
import { createAdminClient } from "@/lib/supabase/admin"

// Tipos de seguro válidos
const VALID_INSURANCE_TYPES = [
  "auto",
  "hogar",
  "vida",
  "cauciones",
  "comercio",
  "viajero",
  "salud",
  "otros",
]

// Sanitizar string removiendo caracteres peligrosos y limitando longitud
function sanitizeString(input: string | undefined | null, maxLength: number): string | null {
  if (!input) return null
  const trimmed = input.trim()
  if (trimmed.length === 0) return null
  if (trimmed.length > maxLength) return trimmed.substring(0, maxLength)
  // Remover caracteres de control y normalizar espacios
  return trimmed.replace(/[\x00-\x1F\x7F]/g, "").replace(/\s+/g, " ")
}

// Validar email
function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email) && email.length <= 255
}

// Validar teléfono (solo números, espacios, guiones, paréntesis y +)
function isValidPhone(phone: string): boolean {
  const phoneRegex = /^[\d\s\-\+\(\)]+$/
  return phoneRegex.test(phone) && phone.replace(/\D/g, "").length >= 8 && phone.length <= 30
}

export async function POST(request: NextRequest) {
  try {
    // Rate limiting básico usando headers (en producción usar Redis o similar)
    const rateLimitKey = request.headers.get("x-forwarded-for") || 
                         request.headers.get("x-real-ip") || 
                         "unknown"
    
    // En producción, implementar rate limiting real con Redis
    // Por ahora solo validamos que el body sea válido JSON y tenga tamaño razonable
    
    const body = await request.json()
    const { name, email, phone, insuranceType, location, message } = body

    // Validación básica
    if (!name || !email || !phone || !insuranceType) {
      return NextResponse.json(
        { error: "Faltan campos requeridos" },
        { status: 400 }
      )
    }

    // Validar y sanitizar campos
    if (!isValidEmail(email)) {
      return NextResponse.json(
        { error: "Email inválido" },
        { status: 400 }
      )
    }

    if (!isValidPhone(phone)) {
      return NextResponse.json(
        { error: "Teléfono inválido" },
        { status: 400 }
      )
    }

    if (!VALID_INSURANCE_TYPES.includes(insuranceType)) {
      return NextResponse.json(
        { error: "Tipo de seguro inválido" },
        { status: 400 }
      )
    }

    // Sanitizar inputs
    const sanitizedName = sanitizeString(name, 200)
    const sanitizedLocation = sanitizeString(location, 200)
    const sanitizedMessage = sanitizeString(message, 2000)

    if (!sanitizedName) {
      return NextResponse.json(
        { error: "El nombre es requerido" },
        { status: 400 }
      )
    }

    // Usar cliente admin para bypassear RLS en operaciones públicas
    const supabase = createAdminClient()

    // Insertar la cotización en Supabase
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { data, error } = await (supabase as any)
      .from("quotes")
      .insert([
        {
          name: sanitizedName,
          email: email.toLowerCase().trim(),
          phone: phone.trim(),
          insurance_type: insuranceType,
          location: sanitizedLocation,
          message: sanitizedMessage,
          status: "pending",
        },
      ])
      .select()
      .single()

    if (error) {
      // No exponer detalles del error en producción
      return NextResponse.json(
        { error: "Error al guardar la cotización" },
        { status: 500 }
      )
    }

    return NextResponse.json(
      { success: true, data },
      { status: 201 }
    )
  } catch (error) {
    // No exponer detalles del error en producción
    return NextResponse.json(
      { error: "Error interno del servidor" },
      { status: 500 }
    )
  }
}

