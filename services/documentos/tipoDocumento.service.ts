/**
 * TÍTULO: Servicio de tipos de documento
 *
 * DESCRIPCIÓN:
 * Contiene las operaciones de negocio relacionadas con los tipos de documento
 * y la comunicación con la base de datos mediante Prisma.
 */

import { prisma } from "@/lib/prisma";
import type { TipoDocumento, CreateTipoDocumentoInput, UpdateTipoDocumentoInput } from "@/types/documentos/tipoDocumento.types";

export async function getTiposDocumento(): Promise<TipoDocumento[]> {
  return await prisma.tipoDocumento.findMany({
    orderBy: { nombre: "asc" },
  });
}

export async function getTipoDocumentoById(id: string): Promise<TipoDocumento | null> {
  return await prisma.tipoDocumento.findUnique({
    where: { id },
  });
}

export async function getTipoDocumentoByNombre(nombre: string): Promise<TipoDocumento | null> {
  return await prisma.tipoDocumento.findUnique({
    where: { nombre },
  });
}

export async function createTipoDocumento(data: CreateTipoDocumentoInput): Promise<TipoDocumento> {
  return await prisma.tipoDocumento.create({
    data,
  });
}

export async function updateTipoDocumento(id: string, data: UpdateTipoDocumentoInput): Promise<TipoDocumento> {
  return await prisma.tipoDocumento.update({
    where: { id },
    data,
  });
}

export async function deleteTipoDocumento(id: string): Promise<TipoDocumento> {
  return await prisma.tipoDocumento.delete({
    where: { id },
  });
}
