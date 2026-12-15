/**
 * TÍTULO: Servicio de documentos de trámite
 *
 * DESCRIPCIÓN:
 * Contiene las operaciones de negocio relacionadas con los documentos de trámite
 * y la comunicación con la base de datos mediante Prisma.
 */

import { prisma } from "@/lib/prisma";
import type {
  TramiteDocumento,
  TramiteDocumentoConTipo,
  CreateTramiteDocumentoInput,
  UpdateTramiteDocumentoInput,
} from "@/types/documentos/tramiteDocumento.types";

export async function getDocumentosByTramiteId(tramiteId: string): Promise<TramiteDocumentoConTipo[]> {
  return await prisma.tramiteDocumento.findMany({
    where: { tramiteId },
    include: {
      tipoDocumento: true,
    },
    orderBy: { createdAt: "asc" },
  });
}

export async function getTramiteDocumentoById(id: string): Promise<TramiteDocumentoConTipo | null> {
  return await prisma.tramiteDocumento.findUnique({
    where: { id },
    include: {
      tipoDocumento: true,
    },
  });
}

export async function createTramiteDocumento(data: CreateTramiteDocumentoInput): Promise<TramiteDocumento> {
  return await prisma.tramiteDocumento.create({
    data,
  });
}

export async function createMultipleTramiteDocumentos(data: CreateTramiteDocumentoInput[]): Promise<TramiteDocumentoConTipo[]> {
  await prisma.tramiteDocumento.createMany({
    data,
    skipDuplicates: true,
  });
  return await getDocumentosByTramiteId(data[0].tramiteId);
}

export async function updateTramiteDocumento(id: string, data: UpdateTramiteDocumentoInput): Promise<TramiteDocumento> {
  return await prisma.tramiteDocumento.update({
    where: { id },
    data,
  });
}

export async function deleteTramiteDocumento(id: string): Promise<TramiteDocumento> {
  return await prisma.tramiteDocumento.delete({
    where: { id },
  });
}

export async function getProgresoDocumentacion(tramiteId: string): Promise<{
  total: number;
  recibidos: number;
  porcentaje: number;
  porEstado: Record<string, number>;
}> {
  const documentos = await getDocumentosByTramiteId(tramiteId);
  
  const total = documentos.length;
  const recibidos = documentos.filter(d => d.estado === "RECIBIDO").length;
  const porcentaje = total > 0 ? Math.round((recibidos / total) * 100) : 0;
  
  const porEstado: Record<string, number> = {
    PENDIENTE: documentos.filter(d => d.estado === "PENDIENTE").length,
    RECIBIDO: documentos.filter(d => d.estado === "RECIBIDO").length,
    OBSERVADO: documentos.filter(d => d.estado === "OBSERVADO").length,
  };
  
  return {
    total,
    recibidos,
    porcentaje,
    porEstado,
  };
}
