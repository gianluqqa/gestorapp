/**
 * TÍTULO: Server Actions de clientes
 *
 * DESCRIPCIÓN:
 * Contiene las Server Actions para crear, actualizar y eliminar clientes.
 * Maneja la validación de formularios y revalidación de caché.
 */

"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { validateClienteInput } from "@/schemas/clientes/cliente.schema";
import {
  getClienteById,
  getClienteByNumeroDocumento,
  getClienteByCuil,
  createCliente,
  updateCliente,
  deleteCliente,
} from "./cliente.service";
import type { FormState } from "@/lib/form.types";

export async function createClienteAction(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const datosFormulario = {
    nombre: formData.get("nombre") as string,
    apellido: formData.get("apellido") as string,
    tipoDocumento: formData.get("tipoDocumento") as string,
    numeroDocumento: formData.get("numeroDocumento") as string,
    cuil: formData.get("cuil") as string,
    telefono: formData.get("telefono") as string,
    email: formData.get("email") as string,
    domicilio: formData.get("domicilio") as string,
    localidad: formData.get("localidad") as string,
    provincia: formData.get("provincia") as string,
    notas: formData.get("notas") as string,
  };

  const resultadoValidacion = validateClienteInput(datosFormulario);
  if (!resultadoValidacion.success || !resultadoValidacion.data) {
    return {
      success: false,
      errors: resultadoValidacion.errors,
      message: "Por favor corrige los errores del formulario.",
    };
  }

  const datosValidados = resultadoValidacion.data;

  try {
    const docExistente = await getClienteByNumeroDocumento(datosValidados.numeroDocumento);
    if (docExistente) {
      return {
        success: false,
        errors: { numeroDocumento: "Ya existe un cliente registrado con este número de documento." },
        message: "El número de documento ya está en uso.",
      };
    }

    if (datosValidados.cuil) {
      const cuilExistente = await getClienteByCuil(datosValidados.cuil);
      if (cuilExistente) {
        return {
          success: false,
          errors: { cuil: "Ya existe un cliente registrado con este CUIL." },
          message: "El CUIL ya está registrado por otro cliente.",
        };
      }
    }

    await createCliente(datosValidados);
    revalidatePath("/clientes");
  } catch (error: unknown) {
    if (error && typeof error === "object" && "code" in error && error.code === "P2002") {
      const targets = error && typeof error === "object" && "meta" in error && error.meta && typeof error.meta === "object" && "target" in error.meta ? error.meta.target as unknown : undefined;
      if (Array.isArray(targets) && targets.includes("cuil")) {
        return {
          success: false,
          errors: { cuil: "El CUIL ya se encuentra registrado." },
          message: "El CUIL ya se encuentra registrado.",
        };
      }
      return {
        success: false,
        errors: { numeroDocumento: "El número de documento ya se encuentra registrado." },
        message: "El número de documento ya se encuentra registrado.",
      };
    }

    return {
      success: false,
      message: "Ocurrió un error inesperado al registrar el cliente.",
    };
  }

  redirect("/clientes");
}

export async function updateClienteAction(
  id: string,
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const rawData = {
    nombre: formData.get("nombre") as string,
    apellido: formData.get("apellido") as string,
    tipoDocumento: formData.get("tipoDocumento") as string,
    numeroDocumento: formData.get("numeroDocumento") as string,
    cuil: formData.get("cuil") as string,
    telefono: formData.get("telefono") as string,
    email: formData.get("email") as string,
    domicilio: formData.get("domicilio") as string,
    localidad: formData.get("localidad") as string,
    provincia: formData.get("provincia") as string,
    notas: formData.get("notas") as string,
  };

  const validation = validateClienteInput(rawData);
  if (!validation.success || !validation.data) {
    return {
      success: false,
      errors: validation.errors,
      message: "Por favor corrige los errores del formulario.",
    };
  }

  const data = validation.data;

  try {
    const clienteActual = await getClienteById(id);
    if (!clienteActual) {
      return {
        success: false,
        message: "El cliente que intentas editar no existe.",
      };
    }

    // Comprobar número de documento duplicado excluyendo al cliente actual
    const docExistente = await getClienteByNumeroDocumento(data.numeroDocumento);
    if (docExistente && docExistente.id !== id) {
      return {
        success: false,
        errors: { numeroDocumento: "Este número de documento pertenece a otro cliente." },
        message: "Este número de documento pertenece a otro cliente.",
      };
    }

    // Comprobar CUIL duplicado si fue informado
    if (data.cuil) {
      const cuilExistente = await getClienteByCuil(data.cuil);
      if (cuilExistente && cuilExistente.id !== id) {
        return {
          success: false,
          errors: { cuil: "Este CUIL pertenece a otro cliente." },
          message: "Este CUIL pertenece a otro cliente.",
        };
      }
    }

    await updateCliente(id, data);
    revalidatePath("/clientes");
    revalidatePath(`/clientes/${id}`);
  } catch (error: unknown) {
    if (error && typeof error === "object" && "code" in error && error.code === "P2002") {
      return {
        success: false,
        message: "Un dato único (documento o CUIL) ya está registrado por otro cliente.",
      };
    }

    return {
      success: false,
      message: "Ocurrió un error inesperado al actualizar el cliente.",
    };
  }

  redirect("/clientes");
}

export async function deleteClienteAction(id: string): Promise<{ success: boolean; message?: string }> {
  try {
    const cliente = await getClienteById(id);
    if (!cliente) {
      return {
        success: false,
        message: "El cliente no existe o ya fue eliminado.",
      };
    }

    await deleteCliente(id);
    revalidatePath("/clientes");
    return { success: true };
  } catch {
    return {
      success: false,
      message: "Ocurrió un error al intentar eliminar el cliente.",
    };
  }
}
