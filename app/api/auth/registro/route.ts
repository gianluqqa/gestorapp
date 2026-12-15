/**
 * TÍTULO: API de registro
 *
 * DESCRIPCIÓN:
 * Endpoint para registrar nuevos usuarios utilizando Better Auth.
 * Combina nombre y apellido en el campo name de User.
 */

import { auth } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { nombre, apellido, email, password } = body;

    if (!nombre || !apellido || !email || !password) {
      return Response.json(
        { error: "Todos los campos son requeridos" },
        { status: 400 }
      );
    }

    const name = `${nombre} ${apellido}`.trim();

    await auth.api.signUpEmail({
      body: {
        email,
        password,
        name,
      },
    });

    return Response.json({ success: true });
  } catch (error) {
    console.error("Error en registro:", error);
    return Response.json(
      { error: "Error al registrar usuario. El email podría ya estar en uso." },
      { status: 500 }
    );
  }
}
