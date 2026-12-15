/**
 * TÍTULO: Server Actions de tipos de documento
 *
 * DESCRIPCIÓN:
 * Contiene las Server Actions para crear, actualizar y activar/desactivar tipos de documento.
 * Maneja la validación de formularios y revalidación de caché.
 */

"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { validateTipoDocumentoInput } from "@/schemas/documentos/tipoDocumento.schema";
import {
  getTipoDocumentoById,
  getTipoDocumentoByNombre,
  createTipoDocumento,
  updateTipoDocumento,
  deleteTipoDocumento,
} from "./tipoDocumento.service";
import type { FormState } from "@/lib/form.types";

export async function createTipoDocumentoAction(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const datosFormulario = {
    nombre: formData.get("nombre") as string,
    descripcion: formData.get("descripcion") as string,
  };

  const resultadoValidacion = validateTipoDocumentoInput(datosFormulario);
  if (!resultadoValidacion.success || !resultadoValidacion.data) {
    return {
      success: false,
      errors: resultadoValidacion.errors,
      message: "Por favor corrige los errores del formulario.",
    };
  }

  const datosValidados = resultadoValidacion.data;

  try {
    const nombreExistente = await getTipoDocumentoByNombre(datosValidados.nombre);
    if (nombreExistente) {
      return {
        success: false,
        errors: { nombre: "Ya existe un tipo de documento con este nombre." },
        message: "El nombre del tipo de documento ya está en uso.",
      };
    }

    await createTipoDocumento(datosValidados);
    revalidatePath("/configuracion/documentos");
  } catch (error: unknown) {
    if (error && typeof error === "object" && "code" in error && error.code === "P2002") {
      return {
        success: false,
        errors: { nombre: "El nombre del tipo de documento ya se encuentra registrado." },
        message: "El nombre ya está en uso.",
      };
    }

    return {
      success: false,
      message: "Ocurrió un error inesperado al registrar el tipo de documento.",
    };
  }

  redirect("/configuracion/documentos");
}

export async function updateTipoDocumentoAction(
  id: string,
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const datosFormulario = {
    nombre: formData.get("nombre") as string,
    descripcion: formData.get("descripcion") as string,
  };

  const resultadoValidacion = validateTipoDocumentoInput(datosFormulario);
  if (!resultadoValidacion.success || !resultadoValidacion.data) {
    return {
      success: false,
      errors: resultadoValidacion.errors,
      message: "Por favor corrige los errores del formulario.",
    };
  }

  const datosValidados = resultadoValidacion.data;

  try {
    const tipoActual = await getTipoDocumentoById(id);
    if (!tipoActual) {
      return {
        success: false,
        message: "El tipo de documento que intentas editar no existe.",
      };
    }

    const nombreExistente = await getTipoDocumentoByNombre(datosValidados.nombre);
    if (nombreExistente && nombreExistente.id !== id) {
      return {
        success: false,
        errors: { nombre: "Este nombre pertenece a otro tipo de documento." },
        message: "El nombre ya está en uso por otro tipo de documento.",
      };
    }

    await updateTipoDocumento(id, datosValidados);
    revalidatePath("/configuracion/documentos");
    revalidatePath(`/configuracion/documentos/${id}`);
  } catch (error: unknown) {
    if (error && typeof error === "object" && "code" in error && error.code === "P2002") {
      return {
        success: false,
        errors: { nombre: "El nombre del tipo de documento ya está en uso." },
        message: "El nombre ya está en uso.",
      };
    }

    return {
      success: false,
      message: "Ocurrió un error inesperado al actualizar el tipo de documento.",
    };
  }

  redirect("/configuracion/documentos");
}

export async function deleteTipoDocumentoAction(id: string): Promise<{ success: boolean; message?: string }> {
  try {
    const tipoDocumento = await getTipoDocumentoById(id);
    if (!tipoDocumento) {
      return {
        success: false,
        message: "El tipo de documento no existe.",
      };
    }

    await deleteTipoDocumento(id);
    revalidatePath("/configuracion/documentos");
    return { success: true };
  } catch {
    return {
      success: false,
      message: "Ocurrió un error al eliminar el tipo de documento.",
    };
  }
}

