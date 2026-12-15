import { getTramites } from "@/services/tramites/tramite.service";
import { obtenerUsuarioAutenticado } from "@/lib/session";
import { redirect } from "next/navigation";
import { Wallet, DollarSign } from "lucide-react";
import { formatDate } from "@/lib/utils";
import { tipoTramiteLabels } from "@/types/tramites/tramite.types";

export default async function CajaPage() {
  const usuario = await obtenerUsuarioAutenticado();
  if (!usuario) {
    redirect("/login");
  }

  const tramites = await getTramites();

  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

  // Filter tramites for this month
  const tramitesMes = tramites.filter(
    (t) => new Date(t.createdAt) >= startOfMonth
  );

  // Calculate totals
  const totalHonorarios = tramites.reduce((sum, t) => sum + Number(t.honorarios), 0);
  const honorariosMes = tramitesMes.reduce((sum, t) => sum + Number(t.honorarios), 0);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("es-AR", {
      style: "currency",
      currency: "ARS",
    }).format(amount);
  };

  const monthName = new Intl.DateTimeFormat('es-ES', { month: 'long' }).format(now);

  return (
    <main className="min-h-screen bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-8">
        
        {/* Header */}
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold tracking-tight text-white">Arqueo de Caja 💰</h1>
          <p className="text-sm text-neutral-400">
            Resumen de tus ingresos por honorarios (excluye aranceles de DNRPA).
          </p>
        </div>

        {/* Estadísticas */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Honorarios Mes */}
          <div className="border border-neutral-800 rounded-sm p-6 bg-neutral-900 text-white">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-yellow-100 text-black">
                <DollarSign className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-neutral-400 capitalize">
                  Ingresos de {monthName}
                </p>
                <h3 className="text-4xl font-bold tracking-tight text-white">
                  {formatCurrency(honorariosMes)}
                </h3>
              </div>
            </div>
          </div>

          {/* Total Histórico */}
          <div className="border border-neutral-800 rounded-sm p-6 bg-neutral-900 text-white">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-yellow-100 text-black">
                <Wallet className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-neutral-400">
                  Total Histórico Generado
                </p>
                <h3 className="text-4xl font-bold tracking-tight text-white">
                  {formatCurrency(totalHonorarios)}
                </h3>
              </div>
            </div>
          </div>
        </div>

        {/* Tabla de ingresos */}
        <div className="flex flex-col gap-4">
          <h2 className="text-xl font-bold tracking-tight text-white">Detalle de Ingresos por Trámite</h2>
          <div className="border border-neutral-800 rounded-sm overflow-hidden">
            <table className="w-full text-left text-sm">
              <thead className="bg-black border-b border-neutral-800">
                <tr>
                  <th className="px-4 py-3 font-semibold text-white text-xs uppercase tracking-wide">Fecha</th>
                  <th className="px-4 py-3 font-semibold text-white text-xs uppercase tracking-wide">Cliente</th>
                  <th className="px-4 py-3 font-semibold text-white text-xs uppercase tracking-wide">Trámite</th>
                  <th className="px-4 py-3 font-semibold text-white text-xs uppercase tracking-wide text-right">Honorarios</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-800">
                {tramites.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-4 py-10 text-center text-neutral-400 text-sm">
                      No tienes ingresos registrados aún.
                    </td>
                  </tr>
                ) : (
                  tramites.map((tramite) => (
                    <tr key={tramite.id} className="hover:bg-neutral-900 transition-colors duration-100">
                      <td className="px-4 py-3 text-neutral-400">
                        {formatDate(tramite.createdAt)}
                      </td>
                      <td className="px-4 py-3 font-medium text-white">
                        {tramite.vehiculo.cliente.nombre} {tramite.vehiculo.cliente.apellido}
                      </td>
                      <td className="px-4 py-3 text-neutral-300">
                        {tipoTramiteLabels[tramite.tipo] || tramite.tipo}
                        <span className="text-xs text-neutral-500 block">
                          Dominio: {tramite.vehiculo.dominio}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right font-bold text-yellow-200">
                        + {formatCurrency(Number(tramite.honorarios))}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  );
}
