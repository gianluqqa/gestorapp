"use client";

import { useActionState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { createVehiculoAction } from "@/services/vehiculos/vehiculo.actions";
import type { FormState } from "@/lib/form.types";
import type { Cliente } from "@/types/clientes/cliente.types";

interface NuevoVehiculoFormProps {
  clientes: Cliente[];
}

const initialState: FormState = {};

export function NuevoVehiculoForm({ clientes }: NuevoVehiculoFormProps) {
  const [state, formAction, isPending] = useActionState(createVehiculoAction, initialState);

  return (
    <main className="min-h-screen bg-black">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">Nuevo Vehículo</h1>
          <p className="text-sm text-neutral-400">Ingresa los datos del vehículo. Los campos marcados con (*) son obligatorios.</p>
        </div>

        {state?.message && !state.success && (
          <div className="p-3 text-sm rounded-sm bg-red-900/40 text-red-300 border border-red-800">
            {state.message}
          </div>
        )}

        {clientes.length === 0 && (
          <div className="p-4 rounded-sm bg-yellow-100 text-yellow-700 border border-yellow-200 dark:bg-yellow-900/40 dark:text-yellow-300 dark:border-yellow-800 text-sm flex items-center justify-between">
            <span>No hay clientes registrados en la base de datos. Debes registrar un cliente primero.</span>
            <Link href="/clientes/nuevo" className="font-semibold underline">
              Crear cliente
            </Link>
          </div>
        )}

        <form action={formAction} className="flex flex-col gap-6">
          {/* Selección de Cliente */}
          <div className="flex flex-col gap-4 border-b pb-4 border-neutral-800">
            <h2 className="text-sm font-semibold text-white">Cliente Titular (*)</h2>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-neutral-300">Seleccionar Cliente *</label>
              <select
                name="clienteId"
                required
                defaultValue=""
                className="border border-neutral-700 rounded-sm px-3 py-1.5 bg-neutral-800 text-white text-sm"
              >
                <option value="" disabled>-- Selecciona un cliente --</option>
                {clientes.map((cliente) => (
                  <option key={cliente.id} value={cliente.id}>
                    {cliente.nombre} {cliente.apellido} — {cliente.tipoDocumento} {cliente.numeroDocumento}
                  </option>
                ))}
              </select>
              {state?.errors?.clienteId && (
                <span className="text-xs text-red-400">{state.errors.clienteId}</span>
              )}
            </div>
          </div>

          {/* Datos Obligatorios del Vehículo */}
          <div className="flex flex-col gap-4 border-b pb-4 border-neutral-800">
            <h2 className="text-sm font-semibold text-white">Información del Vehículo (*)</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-neutral-300">Dominio / Patente *</label>
                <input
                  type="text"
                  name="dominio"
                  required
                  className="border border-neutral-700 rounded-sm px-3 py-1.5 bg-neutral-800 text-white text-sm uppercase font-mono"
                  placeholder="AB123CD"
                />
                {state?.errors?.dominio && (
                  <span className="text-xs text-red-400">{state.errors.dominio}</span>
                )}
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-neutral-300">Marca *</label>
                <input
                  type="text"
                  name="marca"
                  required
                  className="border border-neutral-700 rounded-sm px-3 py-1.5 bg-neutral-800 text-white text-sm"
                  placeholder="Fiat"
                />
                {state?.errors?.marca && (
                  <span className="text-xs text-red-400">{state.errors.marca}</span>
                )}
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-neutral-300">Modelo *</label>
                <input
                  type="text"
                  name="modelo"
                  required
                  className="border border-neutral-700 rounded-sm px-3 py-1.5 bg-neutral-800 text-white text-sm"
                  placeholder="Cronos"
                />
                {state?.errors?.modelo && (
                  <span className="text-xs text-red-400">{state.errors.modelo}</span>
                )}
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-neutral-300">Año *</label>
                <input
                  type="number"
                  name="anio"
                  required
                  min={1900}
                  max={new Date().getFullYear() + 1}
                  defaultValue={new Date().getFullYear()}
                  className="border border-neutral-700 rounded-sm px-3 py-1.5 bg-neutral-800 text-white text-sm"
                />
                {state?.errors?.anio && (
                  <span className="text-xs text-red-400">{state.errors.anio}</span>
                )}
              </div>

              <div className="flex flex-col gap-1 lg:col-span-4">
                <label className="text-xs font-medium text-neutral-300">Tipo de Vehículo *</label>
                <select
                  name="tipo"
                  required
                  defaultValue="Automóvil"
                  className="border border-neutral-700 rounded-sm px-3 py-1.5 bg-neutral-800 text-white text-sm"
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
                  <span className="text-xs text-red-400">{state.errors.tipo}</span>
                )}
              </div>
            </div>
          </div>

          {/* Datos Opcionales del Vehículo */}
          <div className="flex flex-col gap-4">
            <h2 className="text-sm font-semibold text-white">Motor y Chasis (Opcional)</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="flex flex-col gap-1 lg:col-span-2">
                <label className="text-xs font-medium text-neutral-300">Número de Motor</label>
                <input
                  type="text"
                  name="numeroMotor"
                  className="border border-neutral-700 rounded-sm px-3 py-1.5 bg-neutral-800 text-white text-sm font-mono"
                  placeholder="Identificador del motor"
                />
              </div>

              <div className="flex flex-col gap-1 lg:col-span-2">
                <label className="text-xs font-medium text-neutral-300">Número de Chasis / VIN</label>
                <input
                  type="text"
                  name="numeroChasis"
                  className="border border-neutral-700 rounded-sm px-3 py-1.5 bg-neutral-800 text-white text-sm font-mono"
                  placeholder="Identificador del chasis"
                />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <Button type="submit" variant="primary" disabled={isPending || clientes.length === 0}>
              {isPending ? "Guardando..." : "Guardar Vehículo"}
            </Button>
            <Link href="/vehiculos">
              <Button type="button" variant="outline">Cancelar</Button>
            </Link>
          </div>
        </form>
      </div>
    </main>
  );
}
