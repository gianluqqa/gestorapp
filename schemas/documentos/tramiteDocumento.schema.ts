/**
 * TÍTULO: Validación de documentos de trámite
 *
 * DESCRIPCIÓN:
 * Define las reglas de validación utilizadas para los datos de documentos de trámite
 * en los formularios de creación y actualización.
 */

import { UpdateTramiteDocumentoInput } from "@/types/documentos/tramiteDocumento.types";
import type { ValidationResult } from "@/lib/validation.types";
import type { EstadoDocumento } from "@/app/generated/prisma/client";

export type RawUpdateTramiteDocumentoInput = {
  estado?: string;
  fechaRecepcion?: string;
  observaciones?: string;
};

export function validateUpdateTramiteDocumentoInput(data: Partial<RawUpdateTramiteDocumentoInput>): ValidationResult<UpdateTramiteDocumentoInput> {
  const errors: Record<string, string> = {};

  // Validar estado si se proporciona
  if (data.estado && !["PENDIENTE", "RECIBIDO", "OBSERVADO"].includes(data.estado)) {
    errors.estado = "El estado del documento no es válido.";
  }

  // Validar fecha de recepción si se proporciona
  if (data.fechaRecepcion && data.fechaRecepcion.trim() !== "") {
    const fecha = new Date(data.fechaRecepcion);
    if (isNaN(fecha.getTime())) {
      errors.fechaRecepcion = "La fecha de recepción no es válida.";
    }
  }

  if (Object.keys(errors).length > 0) {
    return { success: false, errors };
  }

  const resultado: UpdateTramiteDocumentoInput = {};

  if (data.estado) {
    resultado.estado = data.estado as EstadoDocumento;
  }

  if (data.fechaRecepcion && data.fechaRecepcion.trim() !== "") {
    resultado.fechaRecepcion = new Date(data.fechaRecepcion);
  } else if (data.fechaRecepcion === "") {
    resultado.fechaRecepcion = null;
  }

  if (data.observaciones !== undefined) {
    resultado.observaciones = data.observaciones.trim() !== "" ? data.observaciones.trim() : null;
  }

  return {
    success: true,
    data: resultado,
  };
}
