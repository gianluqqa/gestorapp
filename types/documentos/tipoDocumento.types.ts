/**
 * TÍTULO: Tipos de TipoDocumento
 *
 * DESCRIPCIÓN:
 * Define los tipos TypeScript utilizados para la entidad TipoDocumento.
 */

import type { TipoDocumento } from "@/app/generated/prisma/client";

export type { TipoDocumento };

export type CreateTipoDocumentoInput = {
  nombre: string;
  descripcion?: string | null;
};

export type UpdateTipoDocumentoInput = Partial<CreateTipoDocumentoInput>;
