/**
 * TÍTULO: Validación de clientes
 *
 * DESCRIPCIÓN:
 * Define las reglas de validación utilizadas para los datos de clientes
 * en los formularios de creación y actualización.
 */

import { CreateClienteInput } from "@/types/clientes/cliente.types";
import type { ValidationResult } from "@/lib/validation.types";

export type RawClienteInput = {
  nombre: string;
  apellido: string;
  tipoDocumento: string;
  numeroDocumento: string;
  cuil?: string;
  telefono?: string;
  email?: string;
  domicilio?: string;
  localidad?: string;
  provincia?: string;
  notas?: string;
};

export function validateClienteInput(data: Partial<RawClienteInput>): ValidationResult<CreateClienteInput> {
  const errors: Record<string, string> = {};

  if (!data.nombre || data.nombre.trim() === "") {
    errors.nombre = "El nombre es obligatorio.";
  }

  if (!data.apellido || data.apellido.trim() === "") {
    errors.apellido = "El apellido es obligatorio.";
  }

  if (!data.tipoDocumento || data.tipoDocumento.trim() === "") {
    errors.tipoDocumento = "El tipo de documento es obligatorio.";
  }

  if (!data.numeroDocumento || data.numeroDocumento.trim() === "") {
    errors.numeroDocumento = "El número de documento es obligatorio.";
  }

  const emailClean = data.email && data.email.trim() !== "" ? data.email.trim().toLowerCase() : null;
  if (emailClean && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailClean)) {
    errors.email = "El correo electrónico no tiene un formato válido.";
  }

  const cuilClean = data.cuil && data.cuil.trim() !== "" ? data.cuil.trim() : null;

  if (Object.keys(errors).length > 0) {
    return { success: false, errors };
  }

  return {
    success: true,
    data: {
      nombre: data.nombre!.trim(),
      apellido: data.apellido!.trim(),
      tipoDocumento: data.tipoDocumento!.trim(),
      numeroDocumento: data.numeroDocumento!.trim(),
      cuil: cuilClean,
      telefono: data.telefono && data.telefono.trim() !== "" ? data.telefono.trim() : null,
      email: emailClean,
      domicilio: data.domicilio && data.domicilio.trim() !== "" ? data.domicilio.trim() : null,
      localidad: data.localidad && data.localidad.trim() !== "" ? data.localidad.trim() : null,
      provincia: data.provincia && data.provincia.trim() !== "" ? data.provincia.trim() : null,
      notas: data.notas && data.notas.trim() !== "" ? data.notas.trim() : null,
    },
  };
}
