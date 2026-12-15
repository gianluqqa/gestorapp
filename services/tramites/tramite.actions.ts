/**
 * TÍTULO: Server Actions de trámites
 *
 * DESCRIPCIÓN:
 * Contiene las Server Actions para crear, actualizar y eliminar trámites.
 * Maneja la validación de formularios y revalidación de caché.
 */

"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { validateTramiteInput } from "@/schemas/tramites/tramite.schema";
import { getVehiculoById } from "@/services/vehiculos/vehiculo.service";
import { createMultipleTramiteDocumentos } from "@/services/documentos/tramiteDocumento.service";
import {
  getTramiteById,
  createTramite,
  updateTramite,
  deleteTramite,
} from "./tramite.service";
import type { FormState } from "@/lib/form.types";

export async function createTramiteAction(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const rawData = {
    vehiculoId: formData.get("vehiculoId") as string,
    tipo: formData.get("tipo") as string,
    estado: formData.get("estado") as string,
    observaciones: formData.get("observaciones") as string,
    arancelesDnrpa: formData.get("arancelesDnrpa") as string,
    honorarios: formData.get("honorarios") as string,
  };

  const validation = validateTramiteInput(rawData);
  if (!validation.success || !validation.data) {
    return {
      success: false,
      errors: validation.errors,
      message: "Por favor corrige los errores del formulario.",
    };
  }

  const data = validation.data;

  try {
    // Verificar que el vehículo seleccionado exista
    const vehiculoExistente = await getVehiculoById(data.vehiculoId);
    if (!vehiculoExistente) {
      return {
        success: false,
        errors: { vehiculoId: "El vehículo seleccionado no existe en el sistema." },
        message: "El vehículo seleccionado no existe.",
      };
    }

    const tramite = await createTramite(data);

    // Obtener documentos seleccionados del formulario
    const documentosSeleccionados = formData.getAll("documentos") as string[];
    if (documentosSeleccionados.length > 0) {
      const documentos = documentosSeleccionados.map(tipoDocumentoId => ({
        tramiteId: tramite.id,
        tipoDocumentoId,
        estado: "RECIBIDO" as const,
      }));
      await createMultipleTramiteDocumentos(documentos);
    }

    revalidatePath("/tramites");
  } catch (error) {
    console.error("Error en createTramiteAction:", error);
    return {
      success: false,
      message: "Ocurrió un error inesperado al registrar el trámite.",
    };
  }

  redirect("/tramites");
}

export async function updateTramiteAction(
  id: string,
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const rawData = {
    vehiculoId: formData.get("vehiculoId") as string,
    tipo: formData.get("tipo") as string,
    estado: formData.get("estado") as string,
    observaciones: formData.get("observaciones") as string,
    fechaFinalizacion: formData.get("fechaFinalizacion") as string,
    arancelesDnrpa: formData.get("arancelesDnrpa") as string,
    honorarios: formData.get("honorarios") as string,
  };

  const validation = validateTramiteInput(rawData);
  if (!validation.success || !validation.data) {
    return {
      success: false,
      errors: validation.errors,
      message: "Por favor corrige los errores del formulario.",
    };
  }

  const data = validation.data;

  try {
    const tramiteActual = await getTramiteById(id);
    if (!tramiteActual) {
      return {
        success: false,
        message: "El trámite que intentas editar no existe.",
      };
    }

    // Verificar vehículo existente
    const vehiculoExistente = await getVehiculoById(data.vehiculoId);
    if (!vehiculoExistente) {
      return {
        success: false,
        errors: { vehiculoId: "El vehículo seleccionado no existe en el sistema." },
        message: "El vehículo seleccionado no existe.",
      };
    }

    // Manejar fechaFinalización
    let fechaFinalizacion: Date | null = null;
    if (rawData.fechaFinalizacion && rawData.fechaFinalizacion.trim() !== "") {
      fechaFinalizacion = new Date(rawData.fechaFinalizacion);
    } else if (data.estado !== "FINALIZADO") {
      // Si no es finalizado, limpiar fechaFinalizacion
      fechaFinalizacion = null;
    }

    await updateTramite(id, {
      ...data,
      fechaFinalizacion,
    });
    revalidatePath("/tramites");
    revalidatePath(`/tramites/${id}`);
  } catch (error) {
    console.error("Error en updateTramiteAction:", error);
    return {
      success: false,
      message: "Ocurrió un error inesperado al actualizar el trámite.",
    };
  }

  redirect("/tramites");
}

export async function deleteTramiteAction(id: string): Promise<{ success: boolean; message?: string }> {
  try {
    const tramite = await getTramiteById(id);
    if (!tramite) {
      return {
        success: false,
        message: "El trámite no existe o ya fue eliminado.",
      };
    }

    await deleteTramite(id);
    revalidatePath("/tramites");
    return { success: true };
  } catch {
    return {
      success: false,
      message: "Ocurrió un error al intentar eliminar el trámite.",
    };
  }
}
