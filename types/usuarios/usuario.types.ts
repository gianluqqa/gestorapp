import type { Usuario } from "@/app/generated/prisma/client";

export type { Usuario };

export type CreateUsuarioInput = {
  nombre: string;
  apellido: string;
  email: string;
  passwordHash: string;
};

export type UpdateUsuarioInput = Partial<CreateUsuarioInput>;

export type UsuarioSinPassword = Omit<Usuario, "passwordHash">;
