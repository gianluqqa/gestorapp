/**
 * TÍTULO: Validación de usuarios
 *
 * DESCRIPCIÓN:
 * Define las reglas de validación utilizadas para los datos de usuarios
 * en los formularios de creación y actualización.
 */

import type { ValidationResult } from "@/lib/validation.types";

export type RawUsuarioInput = {
  nombre: string;
  apellido: string;
  email: string;
  password: string;
};

export type RawUpdateUsuarioInput = {
  nombre: string;
  apellido: string;
  email: string;
  password?: string;
};

export function validateCreateUsuarioInput(data: Partial<RawUsuarioInput>): ValidationResult<RawUsuarioInput> {
  const errors: Record<string, string> = {};

  if (!data.nombre || data.nombre.trim() === "") {
    errors.nombre = "El nombre es obligatorio.";
  }

  if (!data.apellido || data.apellido.trim() === "") {
    errors.apellido = "El apellido es obligatorio.";
  }

  if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
    errors.email = "El correo electrónico no es válido.";
  }

  if (!data.password || data.password.length < 6) {
    errors.password = "La contraseña debe tener al menos 6 caracteres.";
  }

  if (Object.keys(errors).length > 0) {
    return { success: false, errors };
  }

  return {
    success: true,
    data: {
      nombre: data.nombre!.trim(),
      apellido: data.apellido!.trim(),
      email: data.email!.trim().toLowerCase(),
      password: data.password!,
    },
  };
}

export function validateUpdateUsuarioInput(data: Partial<RawUpdateUsuarioInput>): ValidationResult<RawUpdateUsuarioInput> {
  const errors: Record<string, string> = {};

  if (!data.nombre || data.nombre.trim() === "") {
    errors.nombre = "El nombre es obligatorio.";
  }

  if (!data.apellido || data.apellido.trim() === "") {
    errors.apellido = "El apellido es obligatorio.";
  }

  if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
    errors.email = "El correo electrónico no es válido.";
  }

  if (data.password && data.password.trim() !== "" && data.password.length < 6) {
    errors.password = "La contraseña debe tener al menos 6 caracteres.";
  }

  if (Object.keys(errors).length > 0) {
    return { success: false, errors };
  }

  return {
    success: true,
    data: {
      nombre: data.nombre!.trim(),
      apellido: data.apellido!.trim(),
      email: data.email!.trim().toLowerCase(),
      password: data.password && data.password.trim() !== "" ? data.password : undefined,
    },
  };
}
