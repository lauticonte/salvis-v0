import { NextRequest, NextResponse } from "next/server"
import { createAdminClient } from "@/lib/supabase/admin"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, phone, insuranceType, location, message } = body

    // Validación básica
    if (!name || !email || !phone || !insuranceType) {
      return NextResponse.json(
        { error: "Faltan campos requeridos" },
        { status: 400 }
      )
    }

    // Validar email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Email inválido" },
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
          name,
          email,
          phone,
          insurance_type: insuranceType,
          location: location || null,
          message: message || null,
          status: "pending",
        },
      ])
      .select()
      .single()

    if (error) {
      console.error("Error inserting quote:", error)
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
    console.error("Error in quotes API:", error)
    return NextResponse.json(
      { error: "Error interno del servidor" },
      { status: 500 }
    )
  }
}

