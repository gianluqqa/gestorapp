"use client";

import { useActionState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { updateVehiculoAction } from "@/services/vehiculos/vehiculo.actions";
import type { FormState } from "@/lib/form.types";
import type { VehiculoConCliente } from "@/types/vehiculos/vehiculo.types";
import type { Cliente } from "@/types/clientes/cliente.types";

interface EditarVehiculoFormProps {
  vehiculo: VehiculoConCliente;
  clientes: Cliente[];
}

const initialState: FormState = {};

export function EditarVehiculoForm({ vehiculo, clientes }: EditarVehiculoFormProps) {
  const updateActionWithId = updateVehiculoAction.bind(null, vehiculo.id);
  const [state, formAction, isPending] = useActionState(updateActionWithId, initialState);

  return (
    <main className="max-w-2xl mx-auto p-6 flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Editar Vehículo</h1>
        <p className="text-sm text-gray-500">Modifica los datos del vehículo {vehiculo.marca} {vehiculo.modelo} ({vehiculo.dominio}).</p>
      </div>

      {state?.message && !state.success && (
        <div className="p-3 text-sm rounded-md bg-red-50 text-red-600 border border-red-200 dark:bg-red-950/50 dark:text-red-400 dark:border-red-800">
          {state.message}
        </div>
      )}

      <form action={formAction} className="flex flex-col gap-6">
        {/* Selección de Cliente */}
        <div className="flex flex-col gap-4 border-b pb-4 border-gray-200 dark:border-gray-800">
          <h2 className="text-base font-semibold">Cliente Titular (*)</h2>

          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium">Seleccionar Cliente *</label>
            <select
              name="clienteId"
              required
              defaultValue={vehiculo.clienteId}
              className="border rounded-md px-3 py-2 border-gray-300 dark:border-gray-700 bg-transparent dark:bg-zinc-900"
            >
              {clientes.map((cliente) => (
                <option key={cliente.id} value={cliente.id}>
                  {cliente.nombre} {cliente.apellido} — {cliente.tipoDocumento} {cliente.numeroDocumento}
                </option>
              ))}
            </select>
            {state?.errors?.clienteId && (
              <span className="text-xs text-red-500">{state.errors.clienteId}</span>
            )}
          </div>
        </div>

        {/* Datos Obligatorios del Vehículo */}
        <div className="flex flex-col gap-4 border-b pb-4 border-gray-200 dark:border-gray-800">
          <h2 className="text-base font-semibold">Información del Vehículo (*)</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium">Dominio / Patente *</label>
              <input
                type="text"
                name="dominio"
                required
                defaultValue={vehiculo.dominio}
                className="border rounded-md px-3 py-2 border-gray-300 dark:border-gray-700 bg-transparent uppercase font-mono"
              />
              {state?.errors?.dominio && (
                <span className="text-xs text-red-500">{state.errors.dominio}</span>
              )}
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium">Marca *</label>
              <input
                type="text"
                name="marca"
                required
                defaultValue={vehiculo.marca}
                className="border rounded-md px-3 py-2 border-gray-300 dark:border-gray-700 bg-transparent"
              />
              {state?.errors?.marca && (
                <span className="text-xs text-red-500">{state.errors.marca}</span>
              )}
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium">Modelo *</label>
              <input
                type="text"
                name="modelo"
                required
                defaultValue={vehiculo.modelo}
                className="border rounded-md px-3 py-2 border-gray-300 dark:border-gray-700 bg-transparent"
              />
              {state?.errors?.modelo && (
                <span className="text-xs text-red-500">{state.errors.modelo}</span>
              )}
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium">Año *</label>
              <input
                type="number"
                name="anio"
                required
                min={1900}
                max={new Date().getFullYear() + 1}
                defaultValue={vehiculo.anio}
                className="border rounded-md px-3 py-2 border-gray-300 dark:border-gray-700 bg-transparent"
              />
              {state?.errors?.anio && (
                <span className="text-xs text-red-500">{state.errors.anio}</span>
              )}
            </div>

            <div className="flex flex-col gap-1 md:col-span-2">
              <label className="text-sm font-medium">Tipo de Vehículo *</label>
              <select
                name="tipo"
                required
                defaultValue={vehiculo.tipo}
                className="border rounded-md px-3 py-2 border-gray-300 dark:border-gray-700 bg-transparent dark:bg-zinc-900"
              >
                <option value="Automóvil">Automóvil</option>
                <option value="Camioneta">Camioneta</option>
                <option value="Motocicleta">Motocicleta</option>
                <option value="Camión">Camión</option>
                <option value="Acoplado">Acoplado / Semirremolque</option>
                <option value="Utilitario">Utilitario</option>
                <option value="Otro">Otro</option>
              </select>
              {state?.errors?.tipo && (
                <span className="text-xs text-red-500">{state.errors.tipo}</span>
              )}
            </div>
          </div>
        </div>

        {/* Datos Opcionales del Vehículo */}
        <div className="flex flex-col gap-4">
          <h2 className="text-base font-semibold">Motor y Chasis (Opcional)</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium">Número de Motor</label>
              <input
                type="text"
                name="numeroMotor"
                defaultValue={vehiculo.numeroMotor || ""}
                className="border rounded-md px-3 py-2 border-gray-300 dark:border-gray-700 bg-transparent font-mono"
                placeholder="Identificador del motor"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium">Número de Chasis / VIN</label>
              <input
                type="text"
                name="numeroChasis"
                defaultValue={vehiculo.numeroChasis || ""}
                className="border rounded-md px-3 py-2 border-gray-300 dark:border-gray-700 bg-transparent font-mono"
                placeholder="Identificador del chasis"
              />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 pt-2">
          <Button type="submit" variant="primary" disabled={isPending}>
            {isPending ? "Guardando..." : "Guardar Cambios"}
          </Button>
          <Link href="/vehiculos">
            <Button type="button" variant="outline">Cancelar</Button>
          </Link>
        </div>
      </form>
    </main>
  );
}
