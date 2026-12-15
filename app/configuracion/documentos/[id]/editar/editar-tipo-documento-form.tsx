/**
 * TÍTULO: Formulario de edición de tipo de documento
 *
 * DESCRIPCIÓN:
 * Formulario cliente para editar un tipo de documento existente.
 * Reutiliza el mismo diseño que el formulario de creación,
 * prellenando los valores actuales del tipo de documento.
 */

"use client";

import { useActionState } from "react";
import { useCallback } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { updateTipoDocumentoAction } from "@/services/documentos/tipoDocumento.actions";
import type { FormState } from "@/lib/form.types";
import type { TipoDocumento } from "@/types/documentos/tipoDocumento.types";

interface EditarTipoDocumentoFormProps {
  tipoDocumento: TipoDocumento;
}

const initialState: FormState = {};

export function EditarTipoDocumentoForm({ tipoDocumento }: EditarTipoDocumentoFormProps) {
  const updateConId = useCallback(
    (prevState: FormState, formData: FormData) =>
      updateTipoDocumentoAction(tipoDocumento.id, prevState, formData),
    [tipoDocumento.id]
  );

  const [state, formAction, isPending] = useActionState(updateConId, initialState);

  return (
    <main className="max-w-2xl mx-auto p-6 flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Editar Tipo de Documento</h1>
        <p className="text-sm text-gray-500">
          Modificá los datos del tipo de documento. Los campos marcados con (*) son obligatorios.
        </p>
      </div>

      {state?.message && !state.success && (
        <div className="p-3 text-sm rounded-md bg-red-50 text-red-600 border border-red-200 dark:bg-red-950/50 dark:text-red-400 dark:border-red-800">
          {state.message}
        </div>
      )}

      <form action={formAction} className="flex flex-col gap-6">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium">Nombre *</label>
            <input
              type="text"
              name="nombre"
              required
              defaultValue={tipoDocumento.nombre}
              className="border rounded-md px-3 py-2 border-gray-300 dark:border-gray-700 bg-transparent"
              placeholder="DNI"
            />
            {state?.errors?.nombre && (
              <span className="text-xs text-red-500">{state.errors.nombre}</span>
            )}
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium">Descripción</label>
            <textarea
              name="descripcion"
              rows={3}
              defaultValue={tipoDocumento.descripcion ?? ""}
              className="border rounded-md px-3 py-2 border-gray-300 dark:border-gray-700 bg-transparent resize-none"
              placeholder="Descripción del tipo de documento..."
            />
          </div>
        </div>

        <div className="flex items-center gap-3 pt-2">
          <Button type="submit" variant="primary" disabled={isPending}>
            {isPending ? "Guardando..." : "Guardar Cambios"}
          </Button>
          <Link href={`/configuracion/documentos/${tipoDocumento.id}`}>
            <Button type="button" variant="outline">Cancelar</Button>
          </Link>
        </div>
      </form>
    </main>
  );
}
