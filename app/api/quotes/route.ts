import { NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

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

    const supabase = await createClient()

    // Insertar la cotización en Supabase
    const { data, error } = await supabase
      .from("quotes")
      .insert([
        {
          name,
          email,
          phone,
          insurance_type: insuranceType,
          location: location || null,
          message: message || null,
          status: "pending", // Estado inicial: pendiente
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

