/**
 * TÍTULO: Servicio de clientes
 *
 * DESCRIPCIÓN:
 * Contiene las operaciones de negocio relacionadas con los clientes
 * y la comunicación con la base de datos mediante Prisma.
 * Todas las operaciones verifican la propiedad del registro por usuario.
 */

import { prisma } from "@/lib/prisma";
import { obtenerUsuarioAutenticado } from "@/lib/session";
import type { Cliente, CreateClienteInput, UpdateClienteInput } from "@/types/clientes/cliente.types";

export async function getClientes(): Promise<Cliente[]> {
  const usuario = await obtenerUsuarioAutenticado();
  if (!usuario) {
    throw new Error("No autenticado");
  }

  return await prisma.cliente.findMany({
    where: { usuarioId: usuario.id },
    orderBy: { createdAt: "desc" },
  });
}

export async function getClienteById(id: string): Promise<Cliente | null> {
  const usuario = await obtenerUsuarioAutenticado();
  if (!usuario) {
    throw new Error("No autenticado");
  }

  return await prisma.cliente.findFirst({
    where: { id, usuarioId: usuario.id },
  });
}

export async function getClienteByNumeroDocumento(numeroDocumento: string): Promise<Cliente | null> {
  const usuario = await obtenerUsuarioAutenticado();
  if (!usuario) {
    throw new Error("No autenticado");
  }

  return await prisma.cliente.findFirst({
    where: { numeroDocumento, usuarioId: usuario.id },
  });
}

export async function getClienteByCuil(cuil: string): Promise<Cliente | null> {
  const usuario = await obtenerUsuarioAutenticado();
  if (!usuario) {
    throw new Error("No autenticado");
  }

  return await prisma.cliente.findFirst({
    where: { cuil, usuarioId: usuario.id },
  });
}

export async function createCliente(data: CreateClienteInput): Promise<Cliente> {
  const usuario = await obtenerUsuarioAutenticado();
  if (!usuario) {
    throw new Error("No autenticado");
  }

  return await prisma.cliente.create({
    data: {
      ...data,
      usuarioId: usuario.id,
    },
  });
}

export async function updateCliente(id: string, data: UpdateClienteInput): Promise<Cliente> {
  const usuario = await obtenerUsuarioAutenticado();
  if (!usuario) {
    throw new Error("No autenticado");
  }

  const cliente = await prisma.cliente.findFirst({
    where: { id, usuarioId: usuario.id },
  });

  if (!cliente) {
    throw new Error("Cliente no encontrado o no pertenece al usuario");
  }

  return await prisma.cliente.update({
    where: { id },
    data,
  });
}

export async function deleteCliente(id: string): Promise<Cliente> {
  const usuario = await obtenerUsuarioAutenticado();
  if (!usuario) {
    throw new Error("No autenticado");
  }

  const cliente = await prisma.cliente.findFirst({
    where: { id, usuarioId: usuario.id },
  });

  if (!cliente) {
    throw new Error("Cliente no encontrado o no pertenece al usuario");
  }

  return await prisma.cliente.delete({
    where: { id },
  });
}
