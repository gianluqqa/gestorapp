"use client";

import { useActionState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { updateClienteAction } from "@/services/clientes/cliente.actions";
import type { FormState } from "@/lib/form.types";
import type { Cliente } from "@/types/clientes/cliente.types";

interface EditarClienteFormProps {
  cliente: Cliente;
}

const initialState: FormState = {};

export function EditarClienteForm({ cliente }: EditarClienteFormProps) {
  const updateActionWithId = updateClienteAction.bind(null, cliente.id);
  const [state, formAction, isPending] = useActionState(updateActionWithId, initialState);

  return (
    <main className="max-w-2xl mx-auto p-6 flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Editar Cliente</h1>
        <p className="text-sm text-gray-500">Modifica los datos del cliente {cliente.nombre} {cliente.apellido}.</p>
      </div>

      {state?.message && !state.success && (
        <div className="p-3 text-sm rounded-md bg-red-50 text-red-600 border border-red-200 dark:bg-red-950/50 dark:text-red-400 dark:border-red-800">
          {state.message}
        </div>
      )}

      <form action={formAction} className="flex flex-col gap-6">
        {/* Datos Obligatorios */}
        <div className="flex flex-col gap-4 border-b pb-4 border-gray-200 dark:border-gray-800">
          <h2 className="text-base font-semibold">Información Principal (*)</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium">Nombre *</label>
              <input
                type="text"
                name="nombre"
                defaultValue={cliente.nombre}
                required
                className="border rounded-md px-3 py-2 border-gray-300 dark:border-gray-700 bg-transparent"
              />
              {state?.errors?.nombre && (
                <span className="text-xs text-red-500">{state.errors.nombre}</span>
              )}
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium">Apellido *</label>
              <input
                type="text"
                name="apellido"
                defaultValue={cliente.apellido}
                required
                className="border rounded-md px-3 py-2 border-gray-300 dark:border-gray-700 bg-transparent"
              />
              {state?.errors?.apellido && (
                <span className="text-xs text-red-500">{state.errors.apellido}</span>
              )}
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium">Tipo de Documento *</label>
              <select
                name="tipoDocumento"
                defaultValue={cliente.tipoDocumento}
                required
                className="border rounded-md px-3 py-2 border-gray-300 dark:border-gray-700 bg-transparent dark:bg-zinc-900"
              >
                <option value="DNI">DNI</option>
                <option value="CUIT">CUIT</option>
                <option value="CUIL">CUIL</option>
                <option value="PASAPORTE">Pasaporte</option>
                <option value="LC">LC</option>
                <option value="LE">LE</option>
              </select>
              {state?.errors?.tipoDocumento && (
                <span className="text-xs text-red-500">{state.errors.tipoDocumento}</span>
              )}
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium">Número de Documento *</label>
              <input
                type="text"
                name="numeroDocumento"
                defaultValue={cliente.numeroDocumento}
                required
                className="border rounded-md px-3 py-2 border-gray-300 dark:border-gray-700 bg-transparent"
              />
              {state?.errors?.numeroDocumento && (
                <span className="text-xs text-red-500">{state.errors.numeroDocumento}</span>
              )}
            </div>
          </div>
        </div>

        {/* Datos Opcionales */}
        <div className="flex flex-col gap-4">
          <h2 className="text-base font-semibold">Información Adicional (Opcional)</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium">CUIL</label>
              <input
                type="text"
                name="cuil"
                defaultValue={cliente.cuil || ""}
                className="border rounded-md px-3 py-2 border-gray-300 dark:border-gray-700 bg-transparent"
                placeholder="20-12345678-9"
              />
              {state?.errors?.cuil && (
                <span className="text-xs text-red-500">{state.errors.cuil}</span>
              )}
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium">Teléfono</label>
              <input
                type="text"
                name="telefono"
                defaultValue={cliente.telefono || ""}
                className="border rounded-md px-3 py-2 border-gray-300 dark:border-gray-700 bg-transparent"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium">Email</label>
              <input
                type="email"
                name="email"
                defaultValue={cliente.email || ""}
                className="border rounded-md px-3 py-2 border-gray-300 dark:border-gray-700 bg-transparent"
              />
              {state?.errors?.email && (
                <span className="text-xs text-red-500">{state.errors.email}</span>
              )}
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium">Domicilio</label>
              <input
                type="text"
                name="domicilio"
                defaultValue={cliente.domicilio || ""}
                className="border rounded-md px-3 py-2 border-gray-300 dark:border-gray-700 bg-transparent"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium">Localidad</label>
              <input
                type="text"
                name="localidad"
                defaultValue={cliente.localidad || ""}
                className="border rounded-md px-3 py-2 border-gray-300 dark:border-gray-700 bg-transparent"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium">Provincia</label>
              <input
                type="text"
                name="provincia"
                defaultValue={cliente.provincia || ""}
                className="border rounded-md px-3 py-2 border-gray-300 dark:border-gray-700 bg-transparent"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium">Notas u observaciones</label>
            <textarea
              name="notas"
              defaultValue={cliente.notas || ""}
              rows={3}
              className="border rounded-md px-3 py-2 border-gray-300 dark:border-gray-700 bg-transparent resize-none"
            />
          </div>
        </div>

        <div className="flex items-center gap-3 pt-2">
          <Button type="submit" variant="primary" disabled={isPending}>
            {isPending ? "Guardando..." : "Guardar Cambios"}
          </Button>
          <Link href="/clientes">
            <Button type="button" variant="outline">Cancelar</Button>
          </Link>
        </div>
      </form>
    </main>
  );
}
