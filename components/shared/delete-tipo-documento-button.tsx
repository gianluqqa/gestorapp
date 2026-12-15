/**
 * TÍTULO: Botón para eliminar tipo de documento
 *
 * DESCRIPCIÓN:
 * Botón para eliminar un tipo de documento del catálogo.
 * Muestra un diálogo de confirmación antes de eliminar.
 */

"use client";

import { useTransition } from "react";
import { deleteTipoDocumentoAction } from "@/services/documentos/tipoDocumento.actions";

interface DeleteTipoDocumentoButtonProps {
  id: string;
  nombre: string;
}

export function DeleteTipoDocumentoButton({ id, nombre }: DeleteTipoDocumentoButtonProps) {
  const [isPending, startTransition] = useTransition();

  const handleDelete = () => {
    const confirmed = window.confirm(
      `¿Estás seguro de que deseas eliminar el tipo de documento "${nombre}"? Esta acción no se puede deshacer.`
    );

    if (!confirmed) return;

    startTransition(async () => {
      const res = await deleteTipoDocumentoAction(id);
      if (!res.success && res.message) {
        alert(res.message);
      }
    });
  };

  return (
    <button
      onClick={handleDelete}
      disabled={isPending}
      className="text-xs font-medium text-red-600 hover:underline disabled:opacity-50 dark:text-red-400"
    >
      {isPending ? "Eliminando..." : "Eliminar"}
    </button>
  );
}
