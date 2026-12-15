/**
 * TÍTULO: Validación de tipos de documento
 *
 * DESCRIPCIÓN:
 * Define las reglas de validación utilizadas para los datos de tipos de documento
 * en los formularios de creación y actualización.
 */

import { CreateTipoDocumentoInput } from "@/types/documentos/tipoDocumento.types";
import type { ValidationResult } from "@/lib/validation.types";

export type RawTipoDocumentoInput = {
  nombre: string;
  descripcion?: string;
};

export function validateTipoDocumentoInput(data: Partial<RawTipoDocumentoInput>): ValidationResult<CreateTipoDocumentoInput> {
  const errors: Record<string, string> = {};

  if (!data.nombre || data.nombre.trim() === "") {
    errors.nombre = "El nombre del tipo de documento es obligatorio.";
  }

  if (Object.keys(errors).length > 0) {
    return { success: false, errors };
  }

  return {
    success: true,
    data: {
      nombre: data.nombre!.trim(),
      descripcion: data.descripcion && data.descripcion.trim() !== "" ? data.descripcion.trim() : null,
    },
  };
}
