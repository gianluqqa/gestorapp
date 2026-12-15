/**
 * TÍTULO: Botón de eliminación de vehículo
 *
 * DESCRIPCIÓN:
 * Botón que confirma y elimina un vehículo del sistema.
 */

"use client";

import { useTransition } from "react";
import { deleteVehiculoAction } from "@/services/vehiculos/vehiculo.actions";

interface DeleteVehiculoButtonProps {
  id: string;
  dominio: string;
  marca: string;
  modelo: string;
}

export function DeleteVehiculoButton({ id, dominio, marca, modelo }: DeleteVehiculoButtonProps) {
  const [isPending, startTransition] = useTransition();

  const handleDelete = () => {
    const confirmed = window.confirm(
      `¿Estás seguro de que deseas eliminar el vehículo ${marca} ${modelo} (Dominio: ${dominio})?`
    );

    if (!confirmed) return;

    startTransition(async () => {
      const res = await deleteVehiculoAction(id);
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
