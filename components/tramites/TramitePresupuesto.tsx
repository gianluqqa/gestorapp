/**
 * TÍTULO: Sección de presupuesto del trámite
 *
 * DESCRIPCIÓN:
 * Permite ingresar los aranceles DNRPA y los honorarios de la gestoría
 * y muestra el total presupuestado.
 */

"use client";

import { useState } from "react";

interface TramitePresupuestoProps {
  arancelesDnrpaInicial?: number;
  honorariosInicial?: number;
  errorAranceles?: string;
  errorHonorarios?: string;
}

export function TramitePresupuesto({
  arancelesDnrpaInicial = 0,
  honorariosInicial = 0,
  errorAranceles,
  errorHonorarios,
}: TramitePresupuestoProps) {
  const [aranceles, setAranceles] = useState<string>(arancelesDnrpaInicial === 0 ? "" : arancelesDnrpaInicial.toString());
  const [honorarios, setHonorarios] = useState<string>(honorariosInicial === 0 ? "" : honorariosInicial.toString());

  const numAranceles = parseFloat(aranceles) || 0;
  const numHonorarios = parseFloat(honorarios) || 0;
  const total = numAranceles + numHonorarios;

  return (
    <div className="flex flex-col gap-4 border-t pt-4 border-neutral-800">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-white">Presupuesto</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium text-neutral-300">Aranceles DNRPA</label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400">$</span>
            <input
              type="number"
              name="arancelesDnrpa"
              step="0.01"
              min="0"
              value={aranceles}
              onChange={(e) => setAranceles(e.target.value)}
              className="border border-neutral-700 rounded-sm pl-7 pr-3 py-1.5 w-full bg-neutral-800 text-white text-sm [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none [-moz-appearance:_textfield]"
              placeholder="0"
            />
          </div>
          {errorAranceles && (
            <span className="text-xs text-red-400">{errorAranceles}</span>
          )}
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium text-neutral-300">Honorarios</label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400">$</span>
            <input
              type="number"
              name="honorarios"
              step="0.01"
              min="0"
              value={honorarios}
              onChange={(e) => setHonorarios(e.target.value)}
              className="border border-neutral-700 rounded-sm pl-7 pr-3 py-1.5 w-full bg-neutral-800 text-white text-sm [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none [-moz-appearance:_textfield]"
              placeholder="0"
            />
          </div>
          {errorHonorarios && (
            <span className="text-xs text-red-400">{errorHonorarios}</span>
          )}
        </div>
      </div>

      <div className="mt-2 border-t pt-3 border-dashed border-neutral-700">
        <div className="flex items-center justify-between font-semibold text-lg text-white">
          <span>Total</span>
          <span className="text-yellow-200">
            {new Intl.NumberFormat("es-AR", {
              style: "currency",
              currency: "ARS",
            }).format(total)}
          </span>
        </div>
      </div>
    </div>
  );
}
