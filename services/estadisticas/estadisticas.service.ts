import { prisma } from "@/lib/prisma";
import { obtenerUsuarioAutenticado } from "@/lib/session";

export interface DashboardStats {
  totalTramites: number;
  totalClientes: number;
  totalVehiculos: number;
  tramitesMes: number;
  tramitesSemana: number;
}

export async function getDashboardStats(): Promise<DashboardStats> {
  const usuario = await obtenerUsuarioAutenticado();
  if (!usuario) {
    throw new Error("No autenticado");
  }

  const [totalTramites, totalClientes, totalVehiculos] = await Promise.all([
    prisma.tramite.count({ where: { usuarioId: usuario.id } }),
    prisma.cliente.count({ where: { usuarioId: usuario.id } }),
    prisma.vehiculo.count({ where: { usuarioId: usuario.id } }),
  ]);

  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

  // Start of week (assuming Monday as first day of week)
  const day = now.getDay() || 7; 
  const startOfWeek = new Date(now);
  startOfWeek.setHours(0, 0, 0, 0);
  if (day !== 1) {
    startOfWeek.setDate(now.getDate() - (day - 1));
  }

  const [tramitesMes, tramitesSemana] = await Promise.all([
    prisma.tramite.count({ 
      where: { 
        usuarioId: usuario.id,
        createdAt: { gte: startOfMonth }
      } 
    }),
    prisma.tramite.count({ 
      where: { 
        usuarioId: usuario.id,
        createdAt: { gte: startOfWeek }
      } 
    }),
  ]);

  return {
    totalTramites,
    totalClientes,
    totalVehiculos,
    tramitesMes,
    tramitesSemana,
  };
}
