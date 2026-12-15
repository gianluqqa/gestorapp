/**
 * TÍTULO: Server Actions de documentos de trámite
 *
 * DESCRIPCIÓN:
 * Contiene las Server Actions para agregar, actualizar y eliminar documentos de trámite.
 * Maneja la validación de formularios y revalidación de caché.
 */

"use server";

import { revalidatePath } from "next/cache";
import { validateUpdateTramiteDocumentoInput } from "@/schemas/documentos/tramiteDocumento.schema";
import {
  getTramiteDocumentoById,
  createMultipleTramiteDocumentos,
  updateTramiteDocumento,
  deleteTramiteDocumento,
} from "./tramiteDocumento.service";
import type { FormState } from "@/lib/form.types";

export async function addDocumentosToTramiteAction(
  tramiteId: string,
  tipoDocumentoIds: string[]
): Promise<{ success: boolean; message?: string }> {
  try {
    const documentos = tipoDocumentoIds.map(tipoDocumentoId => ({
      tramiteId,
      tipoDocumentoId,
      estado: "PENDIENTE" as const,
    }));

    await createMultipleTramiteDocumentos(documentos);
    revalidatePath(`/tramites/${tramiteId}`);
    return { success: true };
  } catch {
    return {
      success: false,
      message: "Ocurrió un error al agregar los documentos al trámite.",
    };
  }
}

export async function updateTramiteDocumentoAction(
  id: string,
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const datosFormulario = {
    estado: formData.get("estado") as string,
    requerido: formData.get("requerido") as string,
    fechaRecepcion: formData.get("fechaRecepcion") as string,
    observaciones: formData.get("observaciones") as string,
  };

  const resultadoValidacion = validateUpdateTramiteDocumentoInput(datosFormulario);
  if (!resultadoValidacion.success || !resultadoValidacion.data) {
    return {
      success: false,
      errors: resultadoValidacion.errors,
      message: "Por favor corrige los errores del formulario.",
    };
  }

  const datosValidados = resultadoValidacion.data;

  try {
    const documentoActual = await getTramiteDocumentoById(id);
    if (!documentoActual) {
      return {
        success: false,
        message: "El documento que intentas editar no existe.",
      };
    }

    await updateTramiteDocumento(id, datosValidados);
    revalidatePath(`/tramites/${documentoActual.tramiteId}`);
    return {
      success: true,
      message: "Documento actualizado correctamente.",
    };
  } catch {
    return {
      success: false,
      message: "Ocurrió un error inesperado al actualizar el documento.",
    };
  }
}

export async function deleteTramiteDocumentoAction(id: string): Promise<{ success: boolean; message?: string }> {
  try {
    const documento = await getTramiteDocumentoById(id);
    if (!documento) {
      return {
        success: false,
        message: "El documento no existe o ya fue eliminado.",
      };
    }

    await deleteTramiteDocumento(id);
    revalidatePath(`/tramites/${documento.tramiteId}`);
    return { success: true };
  } catch {
    return {
      success: false,
      message: "Ocurrió un error al intentar eliminar el documento.",
    };
  }
}
