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
import { Card, CardContent } from "@/components/ui/card"
import {
  IconCircleCheck,
  IconAlertCircle,
  IconLoader2,
  IconUser,
  IconMail,
  IconPhone,
  IconShield,
  IconMapPin,
  IconMessage,
  IconCheck,
  IconMoneybag,
} from "@tabler/icons-react"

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

    try {
      // Enviar datos a la API
      const response = await fetch("/api/quotes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          insuranceType: formData.insuranceType,
          location: formData.location,
          message: formData.message,
        }),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || "Error al enviar la cotización")
      }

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
      setErrors({
        submit: error instanceof Error ? error.message : "Error al enviar la cotización. Por favor, intentá nuevamente.",
      })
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
    <section id="cotizar" className="py-16 md:py-28 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-[var(--brand-900)]/5 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-[var(--brand-700)]/5 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
          <div className="inline-block mb-4">
              <span className="inline-flex items-center gap-2 text-[var(--brand-500)] font-semibold text-sm uppercase tracking-wider bg-[var(--brand-100)] px-4 py-2 rounded-full">
                <IconMoneybag className="w-4 h-4" />
                COTIZACIÓN GRATUITA
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-[var(--text-900)] mb-4 text-balance">
              Obtené tu cotización gratis
            </h2>
            <p className="text-lg md:text-xl text-[var(--text-600)] max-w-2xl mx-auto text-pretty leading-relaxed">
              Completá el formulario y te contactamos en menos de 24 horas
            </p>
          </div>

          {/* Form Card */}
          <Card className="border-2 border-gray-200 shadow-lg overflow-hidden bg-white">
            <CardContent className="p-6 md:p-10">
              {/* Error Summary */}
              {Object.keys(errors).length > 0 && submitStatus !== "success" && (
                <Alert className="mb-8 border-[var(--danger)] bg-[var(--danger)]/10">
                  <IconAlertCircle className="h-5 w-5 text-[var(--danger)]" />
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

              {/* Submit Error */}
              {submitStatus === "error" && !errors.submit && (
                <Alert className="mb-8 border-[var(--danger)] bg-[var(--danger)]/10">
                  <IconAlertCircle className="h-5 w-5 text-[var(--danger)]" />
                  <AlertDescription className="text-[var(--text-900)]">
                    <strong>Error al enviar la cotización</strong>
                    <p className="mt-2 text-sm">
                      Ocurrió un error al procesar tu solicitud. Por favor, intentá nuevamente o contactanos directamente por WhatsApp.
                    </p>
                  </AlertDescription>
                </Alert>
              )}

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                {/* Personal Information Section */}
                <div className="space-y-6">
                  <div className="pb-4 border-b border-gray-200">
                    <h3 className="text-lg font-semibold text-[var(--text-900)] flex items-center gap-2">
                      <IconUser className="h-5 w-5 text-[var(--brand-900)]" />
                      Información Personal
                    </h3>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Name */}
                    <div className="md:col-span-2">
                      <Label htmlFor="name" className="text-[var(--text-900)] font-medium mb-2 block">
                        Nombre y Apellido <span className="text-[var(--danger)]">*</span>
                      </Label>
                      <div className="relative">
                        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-600)]">
                          <IconUser className="h-5 w-5" />
                        </div>
                        <Input
                          id="name"
                          type="text"
                          value={formData.name}
                          onChange={(e) => handleInputChange("name", e.target.value)}
                          className={`pl-10 h-12 ${errors.name ? "border-[var(--danger)] focus-visible:ring-[var(--danger)]" : "border-gray-300 focus-visible:border-[var(--brand-900)] focus-visible:ring-[var(--brand-900)]/20"}`}
                          placeholder="Ingresá tu nombre completo..."
                          autoComplete="name"
                          aria-invalid={!!errors.name}
                          aria-describedby={errors.name ? "name-error" : undefined}
                        />
                      </div>
                      {errors.name && (
                        <p id="name-error" className="text-sm text-[var(--danger)] mt-1.5 flex items-center gap-1" role="alert">
                          <IconAlertCircle className="h-4 w-4" />
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <Label htmlFor="email" className="text-[var(--text-900)] font-medium mb-2 block">
                        Email <span className="text-[var(--danger)]">*</span>
                      </Label>
                      <div className="relative">
                        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-600)]">
                          <IconMail className="h-5 w-5" />
                        </div>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => handleInputChange("email", e.target.value)}
                          className={`pl-10 h-12 ${errors.email ? "border-[var(--danger)] focus-visible:ring-[var(--danger)]" : "border-gray-300 focus-visible:border-[var(--brand-900)] focus-visible:ring-[var(--brand-900)]/20"}`}
                          placeholder="tumail@ejemplo.com"
                          autoComplete="email"
                          aria-invalid={!!errors.email}
                          aria-describedby={errors.email ? "email-error" : undefined}
                        />
                      </div>
                      {errors.email && (
                        <p id="email-error" className="text-sm text-[var(--danger)] mt-1.5 flex items-center gap-1" role="alert">
                          <IconAlertCircle className="h-4 w-4" />
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Phone */}
                    <div>
                      <Label htmlFor="phone" className="text-[var(--text-900)] font-medium mb-2 block">
                        Teléfono / WhatsApp <span className="text-[var(--danger)]">*</span>
                      </Label>
                      <div className="relative">
                        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-600)]">
                          <IconPhone className="h-5 w-5" />
                        </div>
                        <Input
                          id="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => handleInputChange("phone", e.target.value)}
                          className={`pl-10 h-12 ${errors.phone ? "border-[var(--danger)] focus-visible:ring-[var(--danger)]" : "border-gray-300 focus-visible:border-[var(--brand-900)] focus-visible:ring-[var(--brand-900)]/20"}`}
                          placeholder="11 1234-5678"
                          autoComplete="tel"
                          aria-invalid={!!errors.phone}
                          aria-describedby={errors.phone ? "phone-error" : undefined}
                        />
                      </div>
                      {errors.phone && (
                        <p id="phone-error" className="text-sm text-[var(--danger)] mt-1.5 flex items-center gap-1" role="alert">
                          <IconAlertCircle className="h-4 w-4" />
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Insurance Details Section */}
                <div className="space-y-6 pt-6 border-t border-gray-200">
                  <div className="pb-4 border-b border-gray-200">
                    <h3 className="text-lg font-semibold text-[var(--text-900)] flex items-center gap-2">
                      <IconShield className="h-5 w-5 text-[var(--brand-900)]" />
                      Detalles del Seguro
                    </h3>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Insurance Type */}
                    <div>
                      <Label htmlFor="insuranceType" className="text-[var(--text-900)] font-medium mb-2 block">
                        Tipo de seguro <span className="text-[var(--danger)]">*</span>
                      </Label>
                      <div className="relative">
                        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-600)] z-10">
                          <IconShield className="h-5 w-5" />
                        </div>
                        <Select
                          value={formData.insuranceType}
                          onValueChange={(value) => handleInputChange("insuranceType", value)}
                        >
                          <SelectTrigger
                            id="insuranceType"
                            className={`pl-10 h-12 ${errors.insuranceType ? "border-[var(--danger)] focus:ring-[var(--danger)]" : "border-gray-300 focus:border-[var(--brand-900)] focus:ring-[var(--brand-900)]/20"}`}
                            aria-invalid={!!errors.insuranceType}
                            aria-describedby={errors.insuranceType ? "insuranceType-error" : undefined}
                          >
                            <SelectValue placeholder="Seleccioná un tipo" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="auto">Automotores</SelectItem>
                            <SelectItem value="hogar">Hogar</SelectItem>
                            <SelectItem value="vida">Vida</SelectItem>
                            <SelectItem value="cauciones">Cauciones</SelectItem>
                            <SelectItem value="comercio">Comercio / PYME</SelectItem>
                            <SelectItem value="viajero">Viajero</SelectItem>
                            <SelectItem value="salud">Salud</SelectItem>
                            <SelectItem value="otros">Otros</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      {errors.insuranceType && (
                        <p id="insuranceType-error" className="text-sm text-[var(--danger)] mt-1.5 flex items-center gap-1" role="alert">
                          <IconAlertCircle className="h-4 w-4" />
                          {errors.insuranceType}
                        </p>
                      )}
                    </div>

                    {/* Location */}
                    <div>
                      <Label htmlFor="location" className="text-[var(--text-900)] font-medium mb-2 block">
                        Provincia / Ciudad
                      </Label>
                      <div className="relative">
                        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-600)]">
                          <IconMapPin className="h-5 w-5" />
                        </div>
                        <Input
                          id="location"
                          type="text"
                          value={formData.location}
                          onChange={(e) => handleInputChange("location", e.target.value)}
                          className="pl-10 h-12 border-gray-300 focus-visible:border-[var(--brand-900)] focus-visible:ring-[var(--brand-900)]/20"
                          placeholder="Buenos Aires"
                          autoComplete="address-level1"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <Label htmlFor="message" className="text-[var(--text-900)] font-medium mb-2 block">
                      Mensaje (opcional)
                    </Label>
                    <div className="relative">
                      <div className="absolute left-3 top-3 text-[var(--text-600)]">
                        <IconMessage className="h-5 w-5" />
                      </div>
                      <Textarea
                        id="message"
                        value={formData.message}
                        onChange={(e) => handleInputChange("message", e.target.value)}
                        className="pl-10 min-h-[120px] border-gray-300 focus-visible:border-[var(--brand-900)] focus-visible:ring-[var(--brand-900)]/20 resize-none"
                        placeholder="Contanos más sobre lo que necesitás..."
                      />
                    </div>
                  </div>
                </div>

                {/* Consent */}
                <div className="pt-6 border-t border-gray-200">
                  <div className="flex items-start gap-3">
                    <Checkbox
                      id="consent"
                      checked={formData.consent}
                      onCheckedChange={(checked) => handleInputChange("consent", checked as boolean)}
                      className={`mt-0.5 h-5 w-5 ${errors.consent ? "border-[var(--danger)]" : "border-gray-300"}`}
                      aria-invalid={!!errors.consent}
                      aria-describedby={errors.consent ? "consent-error" : undefined}
                    />
                    <div className="flex-1">
                      <Label
                        htmlFor="consent"
                        className="text-sm text-[var(--text-700)] font-normal cursor-pointer leading-relaxed block"
                      >
                        Acepto la{" "}
                        <a
                          href="#"
                          className="text-[var(--brand-900)] font-semibold hover:text-[var(--brand-700)] underline underline-offset-2 transition-colors"
                        >
                          Política de Privacidad
                        </a>{" "}
                        y ser contactado por WhatsApp/email <span className="text-[var(--danger)]">*</span>
                      </Label>
                      {errors.consent && (
                        <p id="consent-error" className="text-sm text-[var(--danger)] mt-1.5 flex items-center gap-1" role="alert">
                          <IconAlertCircle className="h-4 w-4" />
                          {errors.consent}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  size="lg"
                  disabled={isSubmitting || submitStatus === "success"}
                  className="w-full bg-gradient-to-r from-[var(--brand-700)] to-[var(--brand-600)] hover:from-[var(--brand-800)] hover:to-[var(--brand-600)] text-white font-semibold text-base h-14 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                >
                  {isSubmitting ? (
                    <>
                      <IconLoader2 className="mr-2 h-5 w-5 animate-spin" />
                      Enviando...
                    </>
                  ) : (
                    <>
                      <IconCheck className="mr-2 h-5 w-5" />
                      Obtener cotización
                    </>
                  )}
                </Button>

                {/* Success Message - Debajo del botón para que sea visible */}
                {submitStatus === "success" && (
                  <Alert className="mt-6 border-[var(--success)] bg-[var(--success)]/10">
                    <IconCircleCheck className="h-5 w-5 text-[var(--success)]" />
                    <AlertDescription className="text-[var(--text-900)]">
                      <strong className="text-lg">¡Gracias por tu consulta!</strong>
                      <p className="mt-2">
                        Recibimos tu solicitud correctamente. Nos comunicaremos con vos por WhatsApp en las próximas horas.
                      </p>
                      <div className="flex flex-col sm:flex-row gap-3 mt-4">
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          onClick={() => setSubmitStatus("idle")}
                          className="border-[var(--brand-900)] text-[var(--brand-900)] hover:bg-[var(--brand-900)] hover:text-white"
                        >
                          Enviar otra consulta
                        </Button>
                        <Button
                          size="sm"
                          asChild
                          className="bg-[var(--success)] hover:bg-[var(--success)]/90 text-white"
                        >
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
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
