"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { CheckCircle2, AlertCircle, Loader2 } from "lucide-react"

export function QuoteForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    insuranceType: "",
    location: "",
    message: "",
    consent: false,
  })

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.name.trim()) {
      newErrors.name = "El nombre es requerido"
    }

    if (!formData.email.trim()) {
      newErrors.email = "El email es requerido"
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Ingresá un email válido"
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "El teléfono es requerido"
    }

    if (!formData.insuranceType) {
      newErrors.insuranceType = "Seleccioná un tipo de seguro"
    }

    if (!formData.consent) {
      newErrors.consent = "Debés aceptar la política de privacidad"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)
    setSubmitStatus("idle")

    // Simulate API call
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500))

      // Track event for analytics
      if (typeof window !== "undefined" && (window as any).gtag) {
        ;(window as any).gtag("event", "generate_lead", {
          event_category: "engagement",
          event_label: "quote_form",
          insurance_type: formData.insuranceType,
        })
      }

      setSubmitStatus("success")
      setFormData({
        name: "",
        email: "",
        phone: "",
        insuranceType: "",
        location: "",
        message: "",
        consent: false,
      })
    } catch (error) {
      setSubmitStatus("error")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev }
        delete newErrors[field]
        return newErrors
      })
    }
  }

  return (
    <section id="cotizar" className="py-16 md:py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-900)] mb-4 text-balance">
              Obtené tu cotización gratis
            </h2>
            <p className="text-lg text-[var(--text-600)] text-pretty leading-relaxed">
              Completá el formulario y te contactamos en menos de 24 horas
            </p>
          </div>



          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6" noValidate>
            {/* Name */}
            <div>
              <Label htmlFor="name" className="text-[var(--text-900)] font-medium">
                Nombre y Apellido <span className="text-[var(--danger)]">*</span>
              </Label>
              <Input
                id="name"
                type="text"
                value={formData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                className={`mt-2 ${errors.name ? "border-[var(--danger)] focus-visible:ring-[var(--danger)]" : ""}`}
                placeholder="Juan Pérez"
                autoComplete="name"
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "name-error" : undefined}
              />
              {errors.name && (
                <p id="name-error" className="text-sm text-[var(--danger)] mt-1" role="alert">
                  {errors.name}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <Label htmlFor="email" className="text-[var(--text-900)] font-medium">
                Email <span className="text-[var(--danger)]">*</span>
              </Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                className={`mt-2 ${errors.email ? "border-[var(--danger)] focus-visible:ring-[var(--danger)]" : ""}`}
                placeholder="juan@ejemplo.com"
                autoComplete="email"
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "email-error" : undefined}
              />
              {errors.email && (
                <p id="email-error" className="text-sm text-[var(--danger)] mt-1" role="alert">
                  {errors.email}
                </p>
              )}
            </div>

            {/* Phone */}
            <div>
              <Label htmlFor="phone" className="text-[var(--text-900)] font-medium">
                Teléfono / WhatsApp <span className="text-[var(--danger)]">*</span>
              </Label>
              <Input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => handleInputChange("phone", e.target.value)}
                className={`mt-2 ${errors.phone ? "border-[var(--danger)] focus-visible:ring-[var(--danger)]" : ""}`}
                placeholder="11 1234-5678"
                autoComplete="tel"
                aria-invalid={!!errors.phone}
                aria-describedby={errors.phone ? "phone-error" : undefined}
              />
              {errors.phone && (
                <p id="phone-error" className="text-sm text-[var(--danger)] mt-1" role="alert">
                  {errors.phone}
                </p>
              )}
            </div>

            {/* Insurance Type */}
            <div>
              <Label htmlFor="insuranceType" className="text-[var(--text-900)] font-medium">
                Tipo de seguro <span className="text-[var(--danger)]">*</span>
              </Label>
              <Select
                value={formData.insuranceType}
                onValueChange={(value) => handleInputChange("insuranceType", value)}
              >
                <SelectTrigger
                  id="insuranceType"
                  className={`mt-2 ${errors.insuranceType ? "border-[var(--danger)] focus:ring-[var(--danger)]" : ""}`}
                  aria-invalid={!!errors.insuranceType}
                  aria-describedby={errors.insuranceType ? "insuranceType-error" : undefined}
                >
                  <SelectValue placeholder="Seleccioná un tipo" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="auto">Auto</SelectItem>
                  <SelectItem value="hogar">Hogar</SelectItem>
                  <SelectItem value="vida">Vida</SelectItem>
                  <SelectItem value="salud">Salud</SelectItem>
                  <SelectItem value="comercio">Comercio</SelectItem>
                  <SelectItem value="viajero">Viajero</SelectItem>
                  <SelectItem value="otros">Otros</SelectItem>
                </SelectContent>
              </Select>
              {errors.insuranceType && (
                <p id="insuranceType-error" className="text-sm text-[var(--danger)] mt-1" role="alert">
                  {errors.insuranceType}
                </p>
              )}
            </div>

            {/* Location */}
            <div>
              <Label htmlFor="location" className="text-[var(--text-900)] font-medium">
                Provincia / Ciudad
              </Label>
              <Input
                id="location"
                type="text"
                value={formData.location}
                onChange={(e) => handleInputChange("location", e.target.value)}
                className="mt-2"
                placeholder="Buenos Aires"
                autoComplete="address-level1"
              />
            </div>

            {/* Message */}
            <div>
              <Label htmlFor="message" className="text-[var(--text-900)] font-medium">
                Mensaje (opcional)
              </Label>
              <Textarea
                id="message"
                value={formData.message}
                onChange={(e) => handleInputChange("message", e.target.value)}
                className="mt-2 min-h-[100px]"
                placeholder="Contanos más sobre lo que necesitás..."
              />
            </div>

            {/* Consent */}
            <div className="flex items-start gap-3">
              <Checkbox
                id="consent"
                checked={formData.consent}
                onCheckedChange={(checked) => handleInputChange("consent", checked as boolean)}
                className={errors.consent ? "border-[var(--danger)]" : ""}
                aria-invalid={!!errors.consent}
                aria-describedby={errors.consent ? "consent-error" : undefined}
              />
              <div className="flex-1">
                <Label
                  htmlFor="consent"
                  className="text-sm text-[var(--text-900)] font-normal cursor-pointer leading-relaxed"
                >
                  Acepto la{" "}
                  <a href="#" className="text-[var(--brand-900)] underline hover:text-[var(--brand-700)]">
                    Política de Privacidad
                  </a>{" "}
                  y ser contactado por WhatsApp/email <span className="text-[var(--danger)]">*</span>
                </Label>
                {errors.consent && (
                  <p id="consent-error" className="text-sm text-[var(--danger)] mt-1" role="alert">
                    {errors.consent}
                  </p>
                )}
              </div>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              size="lg"
              disabled={isSubmitting}
              className="w-full bg-[var(--brand-900)] hover:bg-[var(--brand-700)] text-white font-semibold text-base h-12"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Enviando...
                </>
              ) : (
                "Obtener cotización"
              )}
            </Button>
          </form>
                    {/* Success Message */}
                    {submitStatus === "success" && (
            <Alert className="mt-8 border-[var(--success)] bg-[var(--success)]/10">
              <CheckCircle2 className="h-5 w-5 text-[var(--success)]" />
              <AlertDescription className="text-[var(--text-900)]">
                <strong>¡Gracias por tu consulta!</strong> Recibimos tu solicitud correctamente. Nos comunicaremos con
                vos por WhatsApp en las próximas horas.
                <div className="flex gap-4 mt-4">
                  <Button size="sm" variant="outline" onClick={() => setSubmitStatus("idle")}>
                    Volver al inicio
                  </Button>
                  <Button size="sm" asChild className="bg-[var(--success)] hover:bg-[var(--success)]/90">
                    <a
                      href="https://wa.me/5491122464001?text=Hola,%20acabo%20de%20completar%20el%20formulario%20de%20cotización."
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Seguir en WhatsApp
                    </a>
                  </Button>
                </div>
              </AlertDescription>
            </Alert>
          )}

          {/* Error Summary */}
          {Object.keys(errors).length > 0 && (
            <Alert className="mb-8 border-[var(--danger)] bg-[var(--danger)]/10">
              <AlertCircle className="h-5 w-5 text-[var(--danger)]" />
              <AlertDescription className="text-[var(--text-900)]">
                <strong>Por favor, corregí los siguientes errores:</strong>
                <ul className="list-disc list-inside mt-2 space-y-1">
                  {Object.values(errors).map((error, index) => (
                    <li key={index} className="text-sm">
                      {error}
                    </li>
                  ))}
                </ul>
              </AlertDescription>
            </Alert>
          )}
        </div>
      </div>
    </section>
  )
}
