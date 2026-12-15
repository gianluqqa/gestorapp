/**
 * TÍTULO: Configuración de Better Auth
 *
 * DESCRIPCIÓN:
 * Configura Better Auth con Prisma para autenticación de usuarios.
 * Proporciona métodos para registro, login, logout y gestión de sesiones.
 */

import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "./prisma";

export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL || "http://localhost:3000",
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  emailAndPassword: {
    enabled: true,
  },
  session: {
    expiresIn: 60 * 60 * 24 * 7, // 7 días
    updateAge: 60 * 60 * 24, // 1 día
  },
});

export type Session = typeof auth.$Infer.Session;
