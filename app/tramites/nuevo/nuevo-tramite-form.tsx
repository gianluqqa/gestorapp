"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { createTramiteAction } from "@/services/tramites/tramite.actions";
import type { FormState } from "@/lib/form.types";
import { tipoTramiteLabels, estadoTramiteLabels } from "@/types/tramites/tramite.types";
import type { VehiculoConCliente } from "@/types/vehiculos/vehiculo.types";
import type { TipoDocumento } from "@/types/documentos/tipoDocumento.types";
import { TramitePresupuesto } from "@/components/tramites/TramitePresupuesto";

interface NuevoTramiteFormProps {
  vehiculos: VehiculoConCliente[];
  tiposDocumento: TipoDocumento[];
}

const initialState: FormState = {};

export function NuevoTramiteForm({ vehiculos, tiposDocumento }: NuevoTramiteFormProps) {
  const [state, formAction, isPending] = useActionState(createTramiteAction, initialState);
  const [documentosSeleccionados, setDocumentosSeleccionados] = useState<string[]>([]);

  const handleAgregarDocumento = (tipoDocumentoId: string) => {
    if (!documentosSeleccionados.includes(tipoDocumentoId)) {
      setDocumentosSeleccionados([...documentosSeleccionados, tipoDocumentoId]);
    }
  };

  const handleEliminarDocumento = (tipoDocumentoId: string) => {
    setDocumentosSeleccionados(documentosSeleccionados.filter(id => id !== tipoDocumentoId));
  };

  return (
    <main className="min-h-screen bg-black">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">Nuevo Trámite</h1>
          <p className="text-sm text-neutral-400">Ingresa los datos del trámite. Los campos marcados con (*) son obligatorios.</p>
        </div>

        {state?.message && !state.success && (
          <div className="p-3 text-sm rounded-sm bg-red-900/40 text-red-300 border border-red-800">
            {state.message}
          </div>
        )}

        {vehiculos.length === 0 && (
          <div className="p-4 rounded-sm bg-yellow-100 text-yellow-700 border border-yellow-200 dark:bg-yellow-900/40 dark:text-yellow-300 dark:border-yellow-800 text-sm flex items-center justify-between">
            <span>No hay vehículos registrados en la base de datos. Debes registrar un vehículo primero.</span>
            <Link href="/vehiculos/nuevo" className="font-semibold underline">
              Crear vehículo
            </Link>
          </div>
        )}

        <form action={formAction} className="flex flex-col gap-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Columna Izquierda: Datos del Trámite */}
            <div className="lg:col-span-2 flex flex-col gap-6">
              {/* Selección de Vehículo */}
              <div className="flex flex-col gap-4 border-b pb-4 border-neutral-800">
                <h2 className="text-sm font-semibold text-white">Vehículo (*)</h2>

                <div className="flex flex-col gap-1">
                  <label className="text-xs font-medium text-neutral-300">Seleccionar Vehículo *</label>
                  <select
                    name="vehiculoId"
                    required
                    defaultValue=""
                    className="border border-neutral-700 rounded-sm px-3 py-1.5 bg-neutral-800 text-white text-sm"
                  >
                    <option value="" disabled>-- Selecciona un vehículo --</option>
                    {vehiculos.map((vehiculo) => (
                      <option key={vehiculo.id} value={vehiculo.id}>
                        {vehiculo.dominio} — {vehiculo.marca} {vehiculo.modelo} — {vehiculo.cliente.nombre} {vehiculo.cliente.apellido}
                      </option>
                    ))}
                  </select>
                  {state?.errors?.vehiculoId && (
                    <span className="text-xs text-red-400">{state.errors.vehiculoId}</span>
                  )}
                </div>
              </div>

              {/* Datos del Trámite */}
              <div className="flex flex-col gap-4 border-b pb-4 border-neutral-800">
                <h2 className="text-sm font-semibold text-white">Información del Trámite (*)</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-medium text-neutral-300">Tipo de Trámite *</label>
                    <select
                      name="tipo"
                      required
                      defaultValue=""
                      className="border border-neutral-700 rounded-sm px-3 py-1.5 bg-neutral-800 text-white text-sm"
                    >
                      <option value="" disabled>-- Selecciona el tipo de trámite --</option>
                      {Object.entries(tipoTramiteLabels).map(([value, label]) => (
                        <option key={value} value={value}>
                          {label}
                        </option>
                      ))}
                    </select>
                    {state?.errors?.tipo && (
                      <span className="text-xs text-red-400">{state.errors.tipo}</span>
                    )}
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-medium text-neutral-300">Estado *</label>
                    <select
                      name="estado"
                      required
                      defaultValue="PENDIENTE"
                      className="border border-neutral-700 rounded-sm px-3 py-1.5 bg-neutral-800 text-white text-sm"
                    >
                      {Object.entries(estadoTramiteLabels).map(([value, label]) => (
                        <option key={value} value={value}>
                          {label}
                        </option>
                      ))}
                    </select>
                    {state?.errors?.estado && (
                      <span className="text-xs text-red-400">{state.errors.estado}</span>
                    )}
                  </div>
                </div>
              </div>

              {/* Observaciones */}
              <div className="flex flex-col gap-4">
                <h2 className="text-sm font-semibold text-white">Observaciones (Opcional)</h2>

                <div className="flex flex-col gap-1">
                  <label className="text-xs font-medium text-neutral-300">Observaciones</label>
                  <textarea
                    name="observaciones"
                    rows={3}
                    className="border border-neutral-700 rounded-sm px-3 py-1.5 bg-neutral-800 text-white text-sm resize-none"
                    placeholder="Ingresa cualquier observación relevante sobre el trámite..."
                  />
                </div>
              </div>
            </div>

            {/* Columna Derecha: Documentación y Presupuesto */}
            <div className="flex flex-col gap-6 max-h-[calc(100vh-200px)] overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-neutral-700">
              {/* Documentación */}
              <div className="flex flex-col gap-4">
                <h2 className="text-sm font-semibold text-white">Documentación recibida</h2>
                <p className="text-xs text-neutral-400">Seleccioná los documentos que el cliente ya te entregó para este trámite.</p>

                <div className="flex flex-col gap-3">
                  {/* Dropdown para seleccionar documentos */}
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-medium text-neutral-300">Agregar documento</label>
                    <select
                      value=""
                      onChange={(e) => {
                        if (e.target.value) {
                          handleAgregarDocumento(e.target.value);
                          e.target.value = "";
                        }
                      }}
                      disabled={tiposDocumento.length === 0}
                      className="border border-neutral-700 rounded-sm px-3 py-1.5 bg-neutral-800 text-white text-sm"
                    >
                      <option value="" disabled>-- Seleccionar documento --</option>
                      {tiposDocumento
                        .filter(tipo => !documentosSeleccionados.includes(tipo.id))
                        .map((tipo) => (
                          <option key={tipo.id} value={tipo.id}>
                            {tipo.nombre}
                          </option>
                        ))}
                    </select>
                  </div>

                  {/* Lista de documentos seleccionados */}
                  {documentosSeleccionados.length > 0 && (
                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-medium text-neutral-300">Documentos seleccionados:</label>
                      <div className="flex flex-col gap-2 max-h-48 overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-neutral-700">
                        {documentosSeleccionados.map((tipoDocumentoId) => {
                          const tipo = tiposDocumento.find(t => t.id === tipoDocumentoId);
                          if (!tipo) return null;
                          return (
                            <div
                              key={tipoDocumentoId}
                              className="flex items-center justify-between px-3 py-1.5 rounded-sm bg-neutral-800 border border-neutral-700"
                            >
                              <span className="text-sm text-white">{tipo.nombre}</span>
                              <button
                                type="button"
                                onClick={() => handleEliminarDocumento(tipoDocumentoId)}
                                className="text-xs text-red-400 hover:text-red-300"
                              >
                                Eliminar
                              </button>
                              <input
                                type="hidden"
                                name="documentos"
                                value={tipoDocumentoId}
                              />
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {documentosSeleccionados.length === 0 && (
                    <p className="text-xs text-neutral-500 italic">No hay documentos seleccionados.</p>
                  )}
                </div>
              </div>

              {/* Presupuesto */}
              <TramitePresupuesto
                errorAranceles={state?.errors?.arancelesDnrpa}
                errorHonorarios={state?.errors?.honorarios}
              />
            </div>
          </div>

          <div className="flex items-center gap-3 pt-2 sticky bottom-0 bg-black py-4 border-t border-neutral-800">
            <Button type="submit" variant="primary" disabled={isPending || vehiculos.length === 0}>
              {isPending ? "Guardando..." : "Guardar Trámite"}
            </Button>
            <Link href="/tramites">
              <Button type="button" variant="outline">Cancelar</Button>
            </Link>
          </div>
        </form>
      </div>
    </main>
  );
}
