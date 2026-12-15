/**
 * TÍTULO: Validación de vehículos
 *
 * DESCRIPCIÓN:
 * Define las reglas de validación utilizadas para los datos de vehículos
 * en los formularios de creación y actualización.
 */

import { CreateVehiculoInput } from "@/types/vehiculos/vehiculo.types";
import type { ValidationResult } from "@/lib/validation.types";

export type RawVehiculoInput = {
  dominio: string;
  marca: string;
  modelo: string;
  anio: string | number;
  tipo: string;
  clienteId: string;
  numeroMotor?: string;
  numeroChasis?: string;
};

export function validateVehiculoInput(data: Partial<RawVehiculoInput>): ValidationResult<CreateVehiculoInput> {
  const errors: Record<string, string> = {};

  if (!data.dominio || data.dominio.trim() === "") {
    errors.dominio = "El dominio (patente) es obligatorio.";
  }

  if (!data.marca || data.marca.trim() === "") {
    errors.marca = "La marca es obligatoria.";
  }

  if (!data.modelo || data.modelo.trim() === "") {
    errors.modelo = "El modelo es obligatorio.";
  }

  const currentYear = new Date().getFullYear();
  const parsedAnio = typeof data.anio === "number" ? data.anio : parseInt(data.anio || "", 10);
  if (isNaN(parsedAnio) || parsedAnio < 1900 || parsedAnio > currentYear + 1) {
    errors.anio = `El año debe ser un número válido entre 1900 y ${currentYear + 1}.`;
  }

  if (!data.tipo || data.tipo.trim() === "") {
    errors.tipo = "El tipo de vehículo es obligatorio.";
  }

  if (!data.clienteId || data.clienteId.trim() === "") {
    errors.clienteId = "Debe seleccionar un cliente asociado.";
  }

  if (Object.keys(errors).length > 0) {
    return { success: false, errors };
  }

  return {
    success: true,
    data: {
      dominio: data.dominio!.trim().toUpperCase(),
      marca: data.marca!.trim(),
      modelo: data.modelo!.trim(),
      anio: parsedAnio,
      tipo: data.tipo!.trim(),
      clienteId: data.clienteId!.trim(),
      numeroMotor: data.numeroMotor && data.numeroMotor.trim() !== "" ? data.numeroMotor.trim() : null,
      numeroChasis: data.numeroChasis && data.numeroChasis.trim() !== "" ? data.numeroChasis.trim() : null,
    },
  };
}
