/**
 * TÍTULO: Botón de eliminación de usuario
 *
 * DESCRIPCIÓN:
 * Botón que confirma y elimina un usuario del sistema.
 */

"use client";

import { useTransition } from "react";
import { deleteUsuarioAction } from "@/services/usuarios/usuario.actions";

interface DeleteUsuarioButtonProps {
  id: string;
  nombre: string;
  apellido: string;
}

export function DeleteUsuarioButton({ id, nombre, apellido }: DeleteUsuarioButtonProps) {
  const [isPending, startTransition] = useTransition();

  const handleDelete = () => {
    const confirmed = window.confirm(
      `¿Estás seguro de que deseas eliminar al usuario ${nombre} ${apellido}?`
    );

    if (!confirmed) return;

    startTransition(async () => {
      const res = await deleteUsuarioAction(id);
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
