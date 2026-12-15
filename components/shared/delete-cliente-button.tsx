/**
 * TÍTULO: Botón de eliminación de cliente
 *
 * DESCRIPCIÓN:
 * Botón que confirma y elimina un cliente del sistema.
 */

"use client";

import { useTransition } from "react";
import { deleteClienteAction } from "@/services/clientes/cliente.actions";

interface DeleteClienteButtonProps {
  id: string;
  nombre: string;
  apellido: string;
}

export function DeleteClienteButton({ id, nombre, apellido }: DeleteClienteButtonProps) {
  const [isPending, startTransition] = useTransition();

  const handleDelete = () => {
    const confirmed = window.confirm(
      `¿Estás seguro de que deseas eliminar al cliente ${nombre} ${apellido}?`
    );

    if (!confirmed) return;

    startTransition(async () => {
      const res = await deleteClienteAction(id);
      if (!res.success && res.message) {
        alert(res.message);
      }
    });
  };

  return (
    <button
      onClick={handleDelete}
      disabled={isPending}
      className="px-2.5 py-1 text-xs font-semibold rounded-sm text-red-600 hover:text-red-800 disabled:opacity-50 transition-colors duration-150"
    >
      {isPending ? "Eliminando..." : "Eliminar"}
    </button>
  );
}
