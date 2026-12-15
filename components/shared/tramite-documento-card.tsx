/**
 * TÍTULO: Tarjeta de documento de trámite
 *
 * DESCRIPCIÓN:
 * Muestra los datos de un documento asociado a un trámite con un formulario
 * inline para editar estado, requerido, fecha de recepción y observaciones.
 * También permite eliminar el documento del trámite.
 */

"use client";

import { useActionState, useTransition } from "react";
import { useCallback } from "react";
import {
  updateTramiteDocumentoAction,
  deleteTramiteDocumentoAction,
} from "@/services/documentos/tramiteDocumento.actions";
import type { TramiteDocumentoConTipo } from "@/types/documentos/tramiteDocumento.types";
import { estadoDocumentoLabels } from "@/types/documentos/tramiteDocumento.types";
import type { FormState } from "@/lib/form.types";

interface TramiteDocumentoCardProps {
  documento: TramiteDocumentoConTipo;
}

const initialState: FormState = {};

const estadoBadgeClasses: Record<string, string> = {
  PENDIENTE:
    "bg-yellow-50 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-200",
  RECIBIDO:
    "bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300",
  OBSERVADO:
    "bg-orange-100 text-orange-800 dark:bg-orange-900/40 dark:text-orange-300",
};

function formatFechaInput(date: Date | null): string {
  if (!date) return "";
  const d = new Date(date);
  return d.toISOString().split("T")[0];
}

export function TramiteDocumentoCard({ documento }: TramiteDocumentoCardProps) {
  const updateConId = useCallback(
    (prevState: FormState, formData: FormData) =>
      updateTramiteDocumentoAction(documento.id, prevState, formData),
    [documento.id]
  );

  const [state, formAction, isPending] = useActionState(updateConId, initialState);
  const [isDeleting, startDeleteTransition] = useTransition();

  const handleDelete = () => {
    const confirmed = window.confirm(
      `¿Eliminar "${documento.tipoDocumento.nombre}" de este trámite?`
    );
    if (!confirmed) return;

    startDeleteTransition(async () => {
      const res = await deleteTramiteDocumentoAction(documento.id);
      if (!res.success && res.message) {
        alert(res.message);
      }
    });
  };

  const estadoActual = documento.estado as string;

  return (
    <div className="border rounded-lg p-4 border-gray-200 dark:border-gray-800 bg-white dark:bg-zinc-950 flex flex-col gap-4">
      {/* Encabezado */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-1">
          <span className="font-semibold text-sm">{documento.tipoDocumento.nombre}</span>
          <div className="flex items-center gap-2">
            <span
              className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${estadoBadgeClasses[estadoActual] ?? ""}`}
            >
              {estadoDocumentoLabels[estadoActual] ?? estadoActual}
            </span>
          </div>
        </div>
        <button
          onClick={handleDelete}
          disabled={isDeleting}
          className="text-xs text-red-500 hover:text-red-700 disabled:opacity-50 shrink-0"
        >
          {isDeleting ? "Eliminando..." : "Quitar"}
        </button>
      </div>

      {/* Formulario de edición */}
      <form action={formAction} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* Estado */}
        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium text-gray-500">Estado</label>
          <select
            name="estado"
            defaultValue={documento.estado}
            className="border rounded-md px-2 py-1.5 text-sm border-gray-300 dark:border-gray-700 bg-transparent dark:bg-zinc-900"
          >
            <option value="PENDIENTE">Pendiente</option>
            <option value="RECIBIDO">Recibido</option>
            <option value="OBSERVADO">Observado</option>
          </select>
          {state?.errors?.estado && (
            <span className="text-xs text-red-500">{state.errors.estado}</span>
          )}
        </div>

        {/* Fecha de recepción */}
        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium text-gray-500">Fecha de recepción</label>
          <input
            type="date"
            name="fechaRecepcion"
            defaultValue={formatFechaInput(documento.fechaRecepcion)}
            className="border rounded-md px-2 py-1.5 text-sm border-gray-300 dark:border-gray-700 bg-transparent"
          />
          {state?.errors?.fechaRecepcion && (
            <span className="text-xs text-red-500">{state.errors.fechaRecepcion}</span>
          )}
        </div>

        {/* Observaciones */}
        <div className="flex flex-col gap-1 sm:col-span-2">
          <label className="text-xs font-medium text-gray-500">Observaciones</label>
          <input
            type="text"
            name="observaciones"
            defaultValue={documento.observaciones ?? ""}
            placeholder="Sin observaciones"
            className="border rounded-md px-2 py-1.5 text-sm border-gray-300 dark:border-gray-700 bg-transparent"
          />
        </div>

        {/* Acciones */}
        <div className="sm:col-span-2 flex items-center gap-3">
          <button
            type="submit"
            disabled={isPending}
            className="text-xs font-medium text-blue-600 hover:underline disabled:opacity-50 dark:text-blue-400"
          >
            {isPending ? "Guardando..." : "Guardar cambios"}
          </button>
          {state?.message && (
            <span
              className={`text-xs ${state.success ? "text-green-600 dark:text-green-400" : "text-red-500"}`}
            >
              {state.message}
            </span>
          )}
        </div>
      </form>
    </div>
  );
}
