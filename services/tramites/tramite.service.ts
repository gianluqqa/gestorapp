/**
 * TÍTULO: Servicio de trámites
 *
 * DESCRIPCIÓN:
 * Contiene las operaciones de negocio relacionadas con los trámites
 * y la comunicación con la base de datos mediante Prisma.
 * Todas las operaciones verifican la propiedad del registro por usuario.
 */

import { prisma } from "@/lib/prisma";
import { obtenerUsuarioAutenticado } from "@/lib/session";
import type { Tramite, TramiteConVehiculo, TramiteConDocumentos, CreateTramiteInput, UpdateTramiteInput } from "@/types/tramites/tramite.types";

export async function getTramites(): Promise<TramiteConVehiculo[]> {
  const usuario = await obtenerUsuarioAutenticado();
  if (!usuario) {
    throw new Error("No autenticado");
  }

  return await prisma.tramite.findMany({
    where: { usuarioId: usuario.id },
    include: {
      vehiculo: {
        include: {
          cliente: true,
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });
}

export async function getTramiteById(id: string): Promise<TramiteConVehiculo | null> {
  const usuario = await obtenerUsuarioAutenticado();
  if (!usuario) {
    throw new Error("No autenticado");
  }

  return await prisma.tramite.findFirst({
    where: { id, usuarioId: usuario.id },
    include: {
      vehiculo: {
        include: {
          cliente: true,
        },
      },
    },
  });
}

export async function getTramiteByIdConDocumentos(id: string): Promise<TramiteConDocumentos | null> {
  const usuario = await obtenerUsuarioAutenticado();
  if (!usuario) {
    throw new Error("No autenticado");
  }

  return await prisma.tramite.findFirst({
    where: { id, usuarioId: usuario.id },
    include: {
      vehiculo: {
        include: {
          cliente: true,
        },
      },
      documentos: {
        include: {
          tipoDocumento: true,
        },
        orderBy: { createdAt: "asc" },
      },
    },
  });
}

export async function createTramite(data: CreateTramiteInput): Promise<Tramite> {
  const usuario = await obtenerUsuarioAutenticado();
  if (!usuario) {
    throw new Error("No autenticado");
  }

  const { documentos, ...restData } = data;

  return await prisma.tramite.create({
    data: {
      ...restData,
      usuarioId: usuario.id,
      ...(documentos && documentos.length > 0 ? {
        documentos: {
          create: documentos.map((tipoDocumentoId) => ({
            tipoDocumentoId
          }))
        }
      } : {})
    },
  });
}

export async function updateTramite(id: string, data: UpdateTramiteInput): Promise<Tramite> {
  const usuario = await obtenerUsuarioAutenticado();
  if (!usuario) {
    throw new Error("No autenticado");
  }

  const tramite = await prisma.tramite.findFirst({
    where: { id, usuarioId: usuario.id },
  });

  if (!tramite) {
    throw new Error("Trámite no encontrado o no pertenece al usuario");
  }

  const { documentos, ...restData } = data;

  return await prisma.tramite.update({
    where: { id },
    data: {
      ...restData,
      ...(documentos ? {
        documentos: {
          deleteMany: {},
          create: documentos.map((tipoDocumentoId) => ({
            tipoDocumentoId
          }))
        }
      } : {})
    },
  });
}

export async function deleteTramite(id: string): Promise<Tramite> {
  const usuario = await obtenerUsuarioAutenticado();
  if (!usuario) {
    throw new Error("No autenticado");
  }

  const tramite = await prisma.tramite.findFirst({
    where: { id, usuarioId: usuario.id },
  });

  if (!tramite) {
    throw new Error("Trámite no encontrado o no pertenece al usuario");
  }

  return await prisma.tramite.delete({
    where: { id },
  });
}
