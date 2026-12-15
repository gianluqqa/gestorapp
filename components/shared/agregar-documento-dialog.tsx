/**
 * TÍTULO: Diálogo para agregar documentos a un trámite
 *
 * DESCRIPCIÓN:
 * Muestra una lista buscable de tipos de documento activos.
 * Permite seleccionar uno o varios para agregarlos al trámite.
 * Evita que el usuario seleccione tipos ya vinculados al trámite.
 */

"use client";

import { useState, useTransition, useMemo } from "react";
import { addDocumentosToTramiteAction } from "@/services/documentos/tramiteDocumento.actions";
import type { TipoDocumento } from "@/types/documentos/tipoDocumento.types";

interface AgregarDocumentoDialogProps {
  tramiteId: string;
  tiposDisponibles: TipoDocumento[];
}

export function AgregarDocumentoDialog({ tramiteId, tiposDisponibles }: AgregarDocumentoDialogProps) {
  const [abierto, setAbierto] = useState(false);
  const [busqueda, setBusqueda] = useState("");
  const [seleccionados, setSeleccionados] = useState<Set<string>>(new Set());
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const tiposFiltrados = useMemo(
    () =>
      tiposDisponibles.filter((tipo) =>
        tipo.nombre.toLowerCase().includes(busqueda.toLowerCase())
      ),
    [tiposDisponibles, busqueda]
  );

  const toggleSeleccion = (id: string) => {
    setSeleccionados((prev) => {
      const siguiente = new Set(prev);
      if (siguiente.has(id)) {
        siguiente.delete(id);
      } else {
        siguiente.add(id);
      }
      return siguiente;
    });
  };

  const handleAgregar = () => {
    if (seleccionados.size === 0) return;
    setError(null);

    startTransition(async () => {
      const res = await addDocumentosToTramiteAction(tramiteId, Array.from(seleccionados));
      if (!res.success && res.message) {
        setError(res.message);
        return;
      }
      setSeleccionados(new Set());
      setBusqueda("");
      setAbierto(false);
    });
  };

  const handleCerrar = () => {
    setSeleccionados(new Set());
    setBusqueda("");
    setError(null);
    setAbierto(false);
  };

  return (
    <>
      <button
        onClick={() => setAbierto(true)}
        className="text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
      >
        + Agregar documentación
      </button>

      {abierto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-white dark:bg-zinc-900 rounded-lg shadow-xl w-full max-w-md mx-4 flex flex-col overflow-hidden max-h-[80vh]">
            {/* Encabezado */}
            <div className="px-5 py-4 border-b border-gray-200 dark:border-gray-700">
              <h2 className="font-semibold text-base">Agregar documentación</h2>
              <p className="text-xs text-gray-500 mt-0.5">
                Seleccioná los documentos a vincular con este trámite.
              </p>
            </div>

            {/* Buscador */}
            <div className="px-5 py-3 border-b border-gray-200 dark:border-gray-700">
              <input
                type="text"
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                placeholder="Buscar documento..."
                autoFocus
                className="w-full border rounded-md px-3 py-1.5 text-sm border-gray-300 dark:border-gray-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Lista */}
            <div className="flex-1 overflow-y-auto px-5 py-3">
              {tiposFiltrados.length === 0 ? (
                <p className="text-sm text-gray-500 text-center py-4">
                  {tiposDisponibles.length === 0
                    ? "Todos los documentos disponibles ya fueron agregados."
                    : "No se encontraron documentos con ese nombre."}
                </p>
              ) : (
                <ul className="flex flex-col gap-1">
                  {tiposFiltrados.map((tipo) => (
                    <li key={tipo.id}>
                      <label className="flex items-center gap-3 px-2 py-2 rounded-md hover:bg-gray-50 dark:hover:bg-zinc-800 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={seleccionados.has(tipo.id)}
                          onChange={() => toggleSeleccion(tipo.id)}
                          className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        <span className="text-sm">{tipo.nombre}</span>
                      </label>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Error */}
            {error && (
              <div className="px-5 py-2 text-xs text-red-500 border-t border-gray-200 dark:border-gray-700">
                {error}
              </div>
            )}

            {/* Pie */}
            <div className="px-5 py-4 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between gap-3">
              <span className="text-xs text-gray-500">
                {seleccionados.size} seleccionado{seleccionados.size !== 1 ? "s" : ""}
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleCerrar}
                  disabled={isPending}
                  className="px-3 py-1.5 text-sm font-medium border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-zinc-800 disabled:opacity-50"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleAgregar}
                  disabled={isPending || seleccionados.size === 0}
                  className="px-3 py-1.5 text-sm font-medium bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
                >
                  {isPending ? "Agregando..." : "Agregar"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
