"use client";

import { useActionState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { updateTramiteAction } from "@/services/tramites/tramite.actions";
import type { FormState } from "@/lib/form.types";
import { tipoTramiteLabels, estadoTramiteLabels } from "@/types/tramites/tramite.types";
import type { TramiteConVehiculo } from "@/types/tramites/tramite.types";
import type { VehiculoConCliente } from "@/types/vehiculos/vehiculo.types";
import { TramitePresupuesto } from "@/components/tramites/TramitePresupuesto";

interface EditarTramiteFormProps {
  tramite: TramiteConVehiculo;
  vehiculos: VehiculoConCliente[];
}

const initialState: FormState = {};

export function EditarTramiteForm({ tramite, vehiculos }: EditarTramiteFormProps) {
  const [state, formAction, isPending] = useActionState(
    (prevState: FormState, formData: FormData) => updateTramiteAction(tramite.id, prevState, formData),
    initialState
  );

  const formatDateForInput = (date: Date | null | undefined): string => {
    if (!date) return "";
    return new Date(date).toISOString().split('T')[0];
  };

  return (
    <main className="max-w-2xl mx-auto p-6 flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Editar Trámite</h1>
        <p className="text-sm text-gray-500">Modifica los datos del trámite. Los campos marcados con (*) son obligatorios.</p>
      </div>

      {state?.message && !state.success && (
        <div className="p-3 text-sm rounded-md bg-red-50 text-red-600 border border-red-200 dark:bg-red-950/50 dark:text-red-400 dark:border-red-800">
          {state.message}
        </div>
      )}

      <form action={formAction} className="flex flex-col gap-6">
        {/* Selección de Vehículo */}
        <div className="flex flex-col gap-4 border-b pb-4 border-gray-200 dark:border-gray-800">
          <h2 className="text-base font-semibold">Vehículo (*)</h2>

          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium">Seleccionar Vehículo *</label>
            <select
              name="vehiculoId"
              required
              defaultValue={tramite.vehiculoId}
              className="border rounded-md px-3 py-2 border-gray-300 dark:border-gray-700 bg-transparent dark:bg-zinc-900"
            >
              <option value="" disabled>-- Selecciona un vehículo --</option>
              {vehiculos.map((vehiculo) => (
                <option key={vehiculo.id} value={vehiculo.id}>
                  {vehiculo.dominio} — {vehiculo.marca} {vehiculo.modelo} — {vehiculo.cliente.nombre} {vehiculo.cliente.apellido}
                </option>
              ))}
            </select>
            {state?.errors?.vehiculoId && (
              <span className="text-xs text-red-500">{state.errors.vehiculoId}</span>
            )}
          </div>
        </div>

        {/* Datos del Trámite */}
        <div className="flex flex-col gap-4 border-b pb-4 border-gray-200 dark:border-gray-800">
          <h2 className="text-base font-semibold">Información del Trámite (*)</h2>

          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium">Tipo de Trámite *</label>
            <select
              name="tipo"
              required
              defaultValue={tramite.tipo}
              className="border rounded-md px-3 py-2 border-gray-300 dark:border-gray-700 bg-transparent dark:bg-zinc-900"
            >
              {Object.entries(tipoTramiteLabels).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
            {state?.errors?.tipo && (
              <span className="text-xs text-red-500">{state.errors.tipo}</span>
            )}
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium">Estado *</label>
            <select
              name="estado"
              required
              defaultValue={tramite.estado}
              className="border rounded-md px-3 py-2 border-gray-300 dark:border-gray-700 bg-transparent dark:bg-zinc-900"
            >
              {Object.entries(estadoTramiteLabels).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
            {state?.errors?.estado && (
              <span className="text-xs text-red-500">{state.errors.estado}</span>
            )}
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium">Fecha de Finalización</label>
            <input
              type="date"
              name="fechaFinalizacion"
              defaultValue={formatDateForInput(tramite.fechaFinalizacion)}
              className="border rounded-md px-3 py-2 border-gray-300 dark:border-gray-700 bg-transparent"
            />
            <span className="text-xs text-gray-500">
              Solo se debe completar cuando el trámite esté finalizado.
            </span>
          </div>
        </div>

        {/* Observaciones */}
        <div className="flex flex-col gap-4">
          <h2 className="text-base font-semibold">Observaciones (Opcional)</h2>

          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium">Observaciones</label>
            <textarea
              name="observaciones"
              rows={4}
              defaultValue={tramite.observaciones || ""}
              className="border rounded-md px-3 py-2 border-gray-300 dark:border-gray-700 bg-transparent"
              placeholder="Ingresa cualquier observación relevante sobre el trámite..."
            />
          </div>
        </div>

        {/* Presupuesto */}
        <TramitePresupuesto
          arancelesDnrpaInicial={Number(tramite.arancelesDnrpa)}
          honorariosInicial={Number(tramite.honorarios)}
          errorAranceles={state?.errors?.arancelesDnrpa}
          errorHonorarios={state?.errors?.honorarios}
        />

        <div className="flex items-center gap-3 pt-2">
          <Button type="submit" variant="primary" disabled={isPending}>
            {isPending ? "Guardando..." : "Guardar Cambios"}
          </Button>
          <Link href={`/tramites/${tramite.id}`}>
            <Button type="button" variant="outline">Cancelar</Button>
          </Link>
        </div>
      </form>
    </main>
  );
}
