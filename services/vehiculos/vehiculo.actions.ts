/**
 * TÍTULO: Server Actions de vehículos
 *
 * DESCRIPCIÓN:
 * Contiene las Server Actions para crear, actualizar y eliminar vehículos.
 * Maneja la validación de formularios y revalidación de caché.
 */

"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { validateVehiculoInput } from "@/schemas/vehiculos/vehiculo.schema";
import { getClienteById } from "@/services/clientes/cliente.service";
import {
  getVehiculoById,
  getVehiculoByDominio,
  createVehiculo,
  updateVehiculo,
  deleteVehiculo,
} from "./vehiculo.service";
import type { FormState } from "@/lib/form.types";

export async function createVehiculoAction(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const rawData = {
    dominio: formData.get("dominio") as string,
    marca: formData.get("marca") as string,
    modelo: formData.get("modelo") as string,
    anio: formData.get("anio") as string,
    tipo: formData.get("tipo") as string,
    clienteId: formData.get("clienteId") as string,
    numeroMotor: formData.get("numeroMotor") as string,
    numeroChasis: formData.get("numeroChasis") as string,
  };

  const validation = validateVehiculoInput(rawData);
  if (!validation.success || !validation.data) {
    return {
      success: false,
      errors: validation.errors,
      message: "Por favor corrige los errores del formulario.",
    };
  }

  const data = validation.data;

  try {
    // Verificar que el cliente seleccionado exista
    const clienteExistente = await getClienteById(data.clienteId);
    if (!clienteExistente) {
      return {
        success: false,
        errors: { clienteId: "El cliente seleccionado no existe en el sistema." },
        message: "El cliente seleccionado no existe.",
      };
    }

    // Verificar dominio único
    const dominioExistente = await getVehiculoByDominio(data.dominio);
    if (dominioExistente) {
      return {
        success: false,
        errors: { dominio: "El dominio (patente) ya se encuentra registrado." },
        message: "El dominio (patente) ya se encuentra registrado.",
      };
    }

    await createVehiculo(data);
    revalidatePath("/vehiculos");
  } catch (error: unknown) {
    if (error && typeof error === "object" && "code" in error && error.code === "P2002") {
      return {
        success: false,
        errors: { dominio: "El dominio (patente) ya se encuentra registrado." },
        message: "El dominio (patente) ya se encuentra registrado.",
      };
    }

    return {
      success: false,
      message: "Ocurrió un error inesperado al registrar el vehículo.",
    };
  }

  redirect("/vehiculos");
}

export async function updateVehiculoAction(
  id: string,
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const rawData = {
    dominio: formData.get("dominio") as string,
    marca: formData.get("marca") as string,
    modelo: formData.get("modelo") as string,
    anio: formData.get("anio") as string,
    tipo: formData.get("tipo") as string,
    clienteId: formData.get("clienteId") as string,
    numeroMotor: formData.get("numeroMotor") as string,
    numeroChasis: formData.get("numeroChasis") as string,
  };

  const validation = validateVehiculoInput(rawData);
  if (!validation.success || !validation.data) {
    return {
      success: false,
      errors: validation.errors,
      message: "Por favor corrige los errores del formulario.",
    };
  }

  const data = validation.data;

  try {
    const vehiculoActual = await getVehiculoById(id);
    if (!vehiculoActual) {
      return {
        success: false,
        message: "El vehículo que intentas editar no existe.",
      };
    }

    // Verificar cliente existente
    const clienteExistente = await getClienteById(data.clienteId);
    if (!clienteExistente) {
      return {
        success: false,
        errors: { clienteId: "El cliente seleccionado no existe en el sistema." },
        message: "El cliente seleccionado no existe.",
      };
    }

    // Verificar dominio único excluyendo el vehículo actual
    const dominioExistente = await getVehiculoByDominio(data.dominio);
    if (dominioExistente && dominioExistente.id !== id) {
      return {
        success: false,
        errors: { dominio: "Este dominio (patente) ya pertenece a otro vehículo." },
        message: "Este dominio (patente) pertenece a otro vehículo.",
      };
    }

    await updateVehiculo(id, data);
    revalidatePath("/vehiculos");
    revalidatePath(`/vehiculos/${id}`);
  } catch (error: unknown) {
    if (error && typeof error === "object" && "code" in error && error.code === "P2002") {
      return {
        success: false,
        errors: { dominio: "El dominio (patente) ya se encuentra registrado por otro vehículo." },
        message: "El dominio (patente) ya se encuentra registrado por otro vehículo.",
      };
    }

    return {
      success: false,
      message: "Ocurrió un error inesperado al actualizar el vehículo.",
    };
  }

  redirect("/vehiculos");
}

export async function deleteVehiculoAction(id: string): Promise<{ success: boolean; message?: string }> {
  try {
    const vehiculo = await getVehiculoById(id);
    if (!vehiculo) {
      return {
        success: false,
        message: "El vehículo no existe o ya fue eliminado.",
      };
    }

    await deleteVehiculo(id);
    revalidatePath("/vehiculos");
    return { success: true };
  } catch (error: unknown) {
    if (error && typeof error === "object" && "code" in error && (error.code === "P2003" || error.code === "P2014")) {
      return {
        success: false,
        message: "No se puede eliminar el vehículo porque posee trámites o registros asociados.",
      };
    }

    return {
      success: false,
      message: "Ocurrió un error al intentar eliminar el vehículo.",
    };
  }
}
