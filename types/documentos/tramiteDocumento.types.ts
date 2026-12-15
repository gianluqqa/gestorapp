/**
 * TÍTULO: Tipos de TramiteDocumento
 *
 * DESCRIPCIÓN:
 * Define los tipos TypeScript utilizados para la entidad TramiteDocumento.
 */

import type { TramiteDocumento, TipoDocumento, EstadoDocumento } from "@/app/generated/prisma/client";

export type { TramiteDocumento };

export type TramiteDocumentoConTipo = TramiteDocumento & {
  tipoDocumento: TipoDocumento;
};

export type CreateTramiteDocumentoInput = {
  tramiteId: string;
  tipoDocumentoId: string;
  estado?: EstadoDocumento;
  fechaRecepcion?: Date | null;
  observaciones?: string | null;
};

export type UpdateTramiteDocumentoInput = {
  estado?: EstadoDocumento;
  fechaRecepcion?: Date | null;
  observaciones?: string | null;
};

export const estadoDocumentoLabels: Record<string, string> = {
  PENDIENTE: "Pendiente",
  RECIBIDO: "Recibido",
  OBSERVADO: "Observado",
};
