"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { IconLoader2, IconDeviceFloppy, IconArrowLeft } from "@tabler/icons-react";
import Link from "next/link";
import { ImageUpload } from "@/components/admin/image-upload";
import type { Benefit } from "@/lib/supabase/types";

const benefitSchema = z.object({
  title: z.string().min(1, "El título es requerido"),
  description: z.string().min(1, "La descripción es requerida"),
  category: z.string().min(1, "La categoría es requerida"),
  image_url: z.string().url("URL inválida").optional().or(z.literal("")),
  discount_percentage: z.coerce.number().min(0).max(100).optional().nullable(),
  partner_name: z.string().optional(),
  partner_logo_url: z.string().url("URL inválida").optional().or(z.literal("")),
  terms_and_conditions: z.string().optional(),
  valid_until: z.string().optional(),
  is_active: z.boolean().default(true),
  sort_order: z.coerce.number().min(0).default(0),
});

type BenefitFormData = z.infer<typeof benefitSchema>;

interface BenefitFormProps {
  benefit?: Benefit;
}

const CATEGORIES = [
  "Gastronomía",
  "Salud y Bienestar",
  "Entretenimiento",
  "Viajes",
  "Tecnología",
  "Educación",
  "Hogar",
  "Moda",
  "Servicios",
  "Otros",
];

export function BenefitForm({ benefit }: BenefitFormProps) {
  const router = useRouter();
  const supabase = createClient();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<BenefitFormData>({
    resolver: zodResolver(benefitSchema),
    defaultValues: {
      title: benefit?.title || "",
      description: benefit?.description || "",
      category: benefit?.category || "Otros",
      image_url: benefit?.image_url || "",
      discount_percentage: benefit?.discount_percentage || undefined,
      partner_name: benefit?.partner_name || "",
      partner_logo_url: benefit?.partner_logo_url || "",
      terms_and_conditions: benefit?.terms_and_conditions || "",
      valid_until: benefit?.valid_until
        ? benefit.valid_until.split("T")[0]
        : "",
      is_active: benefit?.is_active ?? true,
      sort_order: benefit?.sort_order || 0,
    },
  });

  const isActive = watch("is_active");
  const imageUrl = watch("image_url");

  const onSubmit = async (data: BenefitFormData) => {
    setIsSubmitting(true);
    setError(null);

    try {
      const payload = {
        ...data,
        image_url: data.image_url || null,
        partner_logo_url: data.partner_logo_url || null,
        discount_percentage: data.discount_percentage || null,
        valid_until: data.valid_until || null,
      };

      if (benefit) {
        const { error } = await supabase
          .from("benefits")
          .update(payload)
          .eq("id", benefit.id);

        if (error) throw error;
      } else {
        const { error } = await supabase.from("benefits").insert([payload]);

        if (error) throw error;
      }

      router.push("/admin/beneficios");
      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Ocurrió un error al guardar"
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="border-0 shadow-md">
            <CardHeader>
              <CardTitle className="text-lg">Información del Beneficio</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Título *</Label>
                <Input
                  id="title"
                  {...register("title")}
                  placeholder="Ej: 20% de descuento en restaurantes"
                  className={errors.title ? "border-red-500" : ""}
                />
                {errors.title && (
                  <p className="text-sm text-red-500">{errors.title.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Descripción *</Label>
                <Textarea
                  id="description"
                  {...register("description")}
                  placeholder="Describe el beneficio en detalle..."
                  rows={4}
                  className={errors.description ? "border-red-500" : ""}
                />
                {errors.description && (
                  <p className="text-sm text-red-500">
                    {errors.description.message}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="category">Categoría *</Label>
                  <select
                    id="category"
                    {...register("category")}
                    className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm"
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="discount_percentage">
                    Porcentaje de descuento
                  </Label>
                  <Input
                    id="discount_percentage"
                    type="number"
                    min={0}
                    max={100}
                    {...register("discount_percentage")}
                    placeholder="Ej: 20"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="terms_and_conditions">
                  Términos y condiciones
                </Label>
                <Textarea
                  id="terms_and_conditions"
                  {...register("terms_and_conditions")}
                  placeholder="Condiciones de uso, restricciones, etc."
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-md">
            <CardHeader>
              <CardTitle className="text-lg">Partner / Socio</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="partner_name">Nombre del partner</Label>
                  <Input
                    id="partner_name"
                    {...register("partner_name")}
                    placeholder="Ej: McDonald's"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="partner_logo_url">Logo del partner (URL)</Label>
                  <Input
                    id="partner_logo_url"
                    {...register("partner_logo_url")}
                    placeholder="https://..."
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card className="border-0 shadow-md">
            <CardHeader>
              <CardTitle className="text-lg">Publicación</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="is_active"
                  checked={isActive}
                  onCheckedChange={(checked) =>
                    setValue("is_active", checked === true)
                  }
                />
                <Label htmlFor="is_active" className="cursor-pointer">
                  Beneficio activo
                </Label>
              </div>

              <div className="space-y-2">
                <Label htmlFor="valid_until">Válido hasta</Label>
                <Input
                  id="valid_until"
                  type="date"
                  {...register("valid_until")}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="sort_order">Orden de visualización</Label>
                <Input
                  id="sort_order"
                  type="number"
                  min={0}
                  {...register("sort_order")}
                  placeholder="0"
                />
                <p className="text-xs text-gray-500">
                  Menor número = aparece primero
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-md">
            <CardHeader>
              <CardTitle className="text-lg">Imagen</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Image Upload */}
              <ImageUpload
                value={imageUrl}
                onChange={(url) => setValue("image_url", url, { shouldValidate: true, shouldDirty: true })}
                onRemove={() => setValue("image_url", "", { shouldValidate: true, shouldDirty: true })}
              />

              {/* URL fallback input */}
              <div className="space-y-2">
                <Label htmlFor="image_url">O ingresá una URL</Label>
                <Input
                  id="image_url"
                  {...register("image_url")}
                  placeholder="https://..."
                />
                {errors.image_url && (
                  <p className="text-sm text-red-500">
                    {errors.image_url.message}
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between pt-6 border-t">
        <Link href="/admin/beneficios">
          <Button type="button" variant="outline">
            <IconArrowLeft className="h-4 w-4 mr-2" />
            Cancelar
          </Button>
        </Link>

        <Button
          type="submit"
          disabled={isSubmitting}
          className="bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-500 hover:to-teal-500"
        >
          {isSubmitting ? (
            <>
              <IconLoader2 className="h-4 w-4 mr-2 animate-spin" />
              Guardando...
            </>
          ) : (
            <>
              <IconDeviceFloppy className="h-4 w-4 mr-2" />
              {benefit ? "Guardar cambios" : "Crear beneficio"}
            </>
          )}
        </Button>
      </div>
    </form>
  );
}

