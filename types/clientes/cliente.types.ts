import type { Cliente } from "@/app/generated/prisma/client";

export type { Cliente };

export type CreateClienteInput = {
  nombre: string;
  apellido: string;
  tipoDocumento: string;
  numeroDocumento: string;
  cuil?: string | null;
  telefono?: string | null;
  email?: string | null;
  domicilio?: string | null;
  localidad?: string | null;
  provincia?: string | null;
  notas?: string | null;
};

export type UpdateClienteInput = Partial<CreateClienteInput>;
