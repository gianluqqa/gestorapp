"use client";

import { useActionState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { createClienteAction } from "@/services/clientes/cliente.actions";
import type { FormState } from "@/lib/form.types";

const initialState: FormState = {};

export default function NuevoClientePage() {
  const [state, formAction, isPending] = useActionState(createClienteAction, initialState);

  return (
    <main className="min-h-screen bg-black">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">Nuevo Cliente</h1>
          <p className="text-sm text-neutral-400">Ingresa los datos del cliente. Los campos marcados con (*) son obligatorios.</p>
        </div>

        {state?.message && !state.success && (
          <div className="p-3 text-sm rounded-sm bg-red-900/40 text-red-300 border border-red-800">
            {state.message}
          </div>
        )}

        <form action={formAction} className="flex flex-col gap-6">
          {/* Datos Obligatorios */}
          <div className="flex flex-col gap-4 border-b pb-4 border-neutral-800">
            <h2 className="text-sm font-semibold text-white">Información Principal (*)</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-neutral-300">Nombre *</label>
                <input
                  type="text"
                  name="nombre"
                  required
                  className="border border-neutral-700 rounded-sm px-3 py-1.5 bg-neutral-800 text-white text-sm"
                  placeholder="Juan"
                />
                {state?.errors?.nombre && (
                  <span className="text-xs text-red-400">{state.errors.nombre}</span>
                )}
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-neutral-300">Apellido *</label>
                <input
                  type="text"
                  name="apellido"
                  required
                  className="border border-neutral-700 rounded-sm px-3 py-1.5 bg-neutral-800 text-white text-sm"
                  placeholder="Pérez"
                />
                {state?.errors?.apellido && (
                  <span className="text-xs text-red-400">{state.errors.apellido}</span>
                )}
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-neutral-300">Tipo de Documento *</label>
                <select
                  name="tipoDocumento"
                  defaultValue="DNI"
                  required
                  className="border border-neutral-700 rounded-sm px-3 py-1.5 bg-neutral-800 text-white text-sm"
                >
                  <option value="DNI">DNI</option>
                  <option value="CUIT">CUIT</option>
                  <option value="CUIL">CUIL</option>
                  <option value="PASAPORTE">Pasaporte</option>
                  <option value="LC">LC</option>
                  <option value="LE">LE</option>
                </select>
                {state?.errors?.tipoDocumento && (
                  <span className="text-xs text-red-400">{state.errors.tipoDocumento}</span>
                )}
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-neutral-300">Número de Documento *</label>
                <input
                  type="text"
                  name="numeroDocumento"
                  required
                  className="border border-neutral-700 rounded-sm px-3 py-1.5 bg-neutral-800 text-white text-sm"
                  placeholder="12345678"
                />
                {state?.errors?.numeroDocumento && (
                  <span className="text-xs text-red-400">{state.errors.numeroDocumento}</span>
                )}
              </div>
            </div>
          </div>

          {/* Datos Opcionales */}
          <div className="flex flex-col gap-4">
            <h2 className="text-sm font-semibold text-white">Información Adicional (Opcional)</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-neutral-300">CUIL</label>
                <input
                  type="text"
                  name="cuil"
                  className="border border-neutral-700 rounded-sm px-3 py-1.5 bg-neutral-800 text-white text-sm"
                  placeholder="20-12345678-9"
                />
                {state?.errors?.cuil && (
                  <span className="text-xs text-red-400">{state.errors.cuil}</span>
                )}
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-neutral-300">Teléfono</label>
                <input
                  type="text"
                  name="telefono"
                  className="border border-neutral-700 rounded-sm px-3 py-1.5 bg-neutral-800 text-white text-sm"
                  placeholder="+54 11 1234-5678"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-neutral-300">Email</label>
                <input
                  type="email"
                  name="email"
                  className="border border-neutral-700 rounded-sm px-3 py-1.5 bg-neutral-800 text-white text-sm"
                  placeholder="cliente@ejemplo.com"
                />
                {state?.errors?.email && (
                  <span className="text-xs text-red-400">{state.errors.email}</span>
                )}
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-neutral-300">Domicilio</label>
                <input
                  type="text"
                  name="domicilio"
                  className="border border-neutral-700 rounded-sm px-3 py-1.5 bg-neutral-800 text-white text-sm"
                  placeholder="Av. San Martín 123"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-neutral-300">Localidad</label>
                <input
                  type="text"
                  name="localidad"
                  className="border border-neutral-700 rounded-sm px-3 py-1.5 bg-neutral-800 text-white text-sm"
                  placeholder="Rosario"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-neutral-300">Provincia</label>
                <input
                  type="text"
                  name="provincia"
                  className="border border-neutral-700 rounded-sm px-3 py-1.5 bg-neutral-800 text-white text-sm"
                  placeholder="Santa Fe"
                />
              </div>

              <div className="flex flex-col gap-1 lg:col-span-2">
                <label className="text-xs font-medium text-neutral-300">Notas u observaciones</label>
                <textarea
                  name="notas"
                  rows={2}
                  className="border border-neutral-700 rounded-sm px-3 py-1.5 bg-neutral-800 text-white text-sm resize-none"
                  placeholder="Detalles adicionales sobre el cliente..."
                />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <Button type="submit" variant="primary" disabled={isPending}>
              {isPending ? "Guardando..." : "Guardar Cliente"}
            </Button>
            <Link href="/clientes">
              <Button type="button" variant="outline">Cancelar</Button>
            </Link>
          </div>
        </form>
      </div>
    </main>
  );
}
