/**
 * TÍTULO: API de vehículos
 *
 * DESCRIPCIÓN:
 * Endpoint para crear vehículos.
 */

import { createVehiculo } from "@/services/vehiculos/vehiculo.service";
import { obtenerUsuarioAutenticado } from "@/lib/session";
import type { CreateVehiculoInput } from "@/types/vehiculos/vehiculo.types";

export async function POST(request: Request) {
  try {
    const usuario = await obtenerUsuarioAutenticado();
    if (!usuario) {
      return Response.json({ error: "No autenticado" }, { status: 401 });
    }

    const body = await request.json();
    const vehiculoData: CreateVehiculoInput = {
      ...body,
      usuarioId: usuario.id,
    };

    const vehiculo = await createVehiculo(vehiculoData);

    return Response.json({ id: vehiculo.id, success: true });
  } catch (error) {
    console.error("Error al crear vehículo:", error);
    return Response.json({ error: "Error al crear vehículo" }, { status: 500 });
  }
}
