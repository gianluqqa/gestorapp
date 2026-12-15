"use client";

import { useTransition } from "react";
import { deleteTramiteAction } from "@/services/tramites/tramite.actions";
import { tipoTramiteLabels } from "@/types/tramites/tramite.types";

interface DeleteTramiteButtonProps {
  id: string;
  tipo: string;
  dominio: string;
}

export function DeleteTramiteButton({ id, tipo, dominio }: DeleteTramiteButtonProps) {
  const [isPending, startTransition] = useTransition();

  const handleDelete = () => {
    const tipoLabel = tipoTramiteLabels[tipo] || tipo;
    const confirmed = window.confirm(
      `¿Estás seguro de que deseas eliminar el trámite "${tipoLabel}" del vehículo ${dominio}?`
    );

    if (!confirmed) return;

    startTransition(async () => {
      const res = await deleteTramiteAction(id);
      if (!res.success && res.message) {
        alert(res.message);
      }
    });
  };

  return (
    <button
      onClick={handleDelete}
      disabled={isPending}
      className="text-xs font-medium text-red-600 hover:text-red-800 disabled:opacity-50 dark:text-red-400 dark:hover:text-red-300"
    >
      {isPending ? "Eliminando..." : "Eliminar"}
    </button>
  );
}
