/**
 * TÍTULO: Validación de trámites
 *
 * DESCRIPCIÓN:
 * Define las reglas de validación utilizadas para los datos de trámites
 * en los formularios de creación y actualización.
 */

import { CreateTramiteInput } from "@/types/tramites/tramite.types";
import type { TipoTramite, EstadoTramite } from "@/app/generated/prisma/client";
import type { ValidationResult } from "@/lib/validation.types";

export type RawTramiteInput = {
  vehiculoId: string;
  tipo: string;
  estado: string;
  observaciones?: string;
  fechaFinalizacion?: string;
  arancelesDnrpa?: string;
  honorarios?: string;
};

export function validateTramiteInput(data: Partial<RawTramiteInput>): ValidationResult<CreateTramiteInput> {
  const errors: Record<string, string> = {};

  if (!data.vehiculoId || data.vehiculoId.trim() === "") {
    errors.vehiculoId = "Debe seleccionar un vehículo.";
  }

  if (!data.tipo || data.tipo.trim() === "") {
    errors.tipo = "El tipo de trámite es obligatorio.";
  }

  if (!data.estado || data.estado.trim() === "") {
    errors.estado = "El estado del trámite es obligatorio.";
  }

  let arancelesDnrpa = 0;
  if (data.arancelesDnrpa && data.arancelesDnrpa.trim() !== "") {
    const num = parseFloat(data.arancelesDnrpa.replace(/,/g, ""));
    if (isNaN(num) || num < 0) {
      errors.arancelesDnrpa = "El arancel debe ser un número positivo.";
    } else {
      arancelesDnrpa = num;
    }
  }

  let honorarios = 0;
  if (data.honorarios && data.honorarios.trim() !== "") {
    const num = parseFloat(data.honorarios.replace(/,/g, ""));
    if (isNaN(num) || num < 0) {
      errors.honorarios = "Los honorarios deben ser un número positivo.";
    } else {
      honorarios = num;
    }
  }

  if (Object.keys(errors).length > 0) {
    return { success: false, errors };
  }

  return {
    success: true,
    data: {
      vehiculoId: data.vehiculoId!.trim(),
      tipo: data.tipo!.trim() as TipoTramite,
      estado: data.estado!.trim() as EstadoTramite,
      observaciones: data.observaciones && data.observaciones.trim() !== "" ? data.observaciones.trim() : undefined,
      arancelesDnrpa,
      honorarios,
    },
  };
}
