import { BenefitForm } from "@/components/admin/benefit-form";

export default function NuevoBeneficioPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Nuevo Beneficio</h1>
        <p className="text-gray-600">
          Creá un nuevo beneficio para tus clientes
        </p>
      </div>

      {/* Form */}
      <BenefitForm />
    </div>
  );
}

