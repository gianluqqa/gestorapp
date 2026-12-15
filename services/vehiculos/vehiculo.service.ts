/**
 * TÍTULO: Servicio de vehículos
 *
 * DESCRIPCIÓN:
 * Contiene las operaciones de negocio relacionadas con los vehículos
 * y la comunicación con la base de datos mediante Prisma.
 * Todas las operaciones verifican la propiedad del registro por usuario.
 */

import { prisma } from "@/lib/prisma";
import { obtenerUsuarioAutenticado } from "@/lib/session";
import type { Vehiculo, VehiculoConCliente, CreateVehiculoInput, UpdateVehiculoInput } from "@/types/vehiculos/vehiculo.types";

export async function getVehiculos(): Promise<VehiculoConCliente[]> {
  const usuario = await obtenerUsuarioAutenticado();
  if (!usuario) {
    throw new Error("No autenticado");
  }

  return await prisma.vehiculo.findMany({
    where: { usuarioId: usuario.id },
    include: {
      cliente: true,
    },
    orderBy: { createdAt: "desc" },
  });
}

export async function getVehiculoById(id: string): Promise<VehiculoConCliente | null> {
  const usuario = await obtenerUsuarioAutenticado();
  if (!usuario) {
    throw new Error("No autenticado");
  }

  return await prisma.vehiculo.findFirst({
    where: { id, usuarioId: usuario.id },
    include: {
      cliente: true,
    },
  });
}

export async function getVehiculoByDominio(dominio: string): Promise<Vehiculo | null> {
  const usuario = await obtenerUsuarioAutenticado();
  if (!usuario) {
    throw new Error("No autenticado");
  }

  return await prisma.vehiculo.findFirst({
    where: { dominio, usuarioId: usuario.id },
  });
}

export async function createVehiculo(data: CreateVehiculoInput): Promise<Vehiculo> {
  const usuario = await obtenerUsuarioAutenticado();
  if (!usuario) {
    throw new Error("No autenticado");
  }

  return await prisma.vehiculo.create({
    data: {
      ...data,
      usuarioId: usuario.id,
    },
  });
}

export async function updateVehiculo(id: string, data: UpdateVehiculoInput): Promise<Vehiculo> {
  const usuario = await obtenerUsuarioAutenticado();
  if (!usuario) {
    throw new Error("No autenticado");
  }

  const vehiculo = await prisma.vehiculo.findFirst({
    where: { id, usuarioId: usuario.id },
  });

  if (!vehiculo) {
    throw new Error("Vehículo no encontrado o no pertenece al usuario");
  }

  return await prisma.vehiculo.update({
    where: { id },
    data,
  });
}

export async function deleteVehiculo(id: string): Promise<Vehiculo> {
  const usuario = await obtenerUsuarioAutenticado();
  if (!usuario) {
    throw new Error("No autenticado");
  }

  const vehiculo = await prisma.vehiculo.findFirst({
    where: { id, usuarioId: usuario.id },
  });

  if (!vehiculo) {
    throw new Error("Vehículo no encontrado o no pertenece al usuario");
  }

  return await prisma.vehiculo.delete({
    where: { id },
  });
}
