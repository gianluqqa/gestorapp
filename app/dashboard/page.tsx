import Link from "next/link";
import { getDashboardStats } from "@/services/estadisticas/estadisticas.service";
import { getTramites } from "@/services/tramites/tramite.service";
import { obtenerUsuarioAutenticado } from "@/lib/session";
import { redirect } from "next/navigation";
import { 
  FileText, 
  Users, 
  Car, 
  CalendarDays, 
  Clock 
} from "lucide-react";
import { TramitesHistorico } from "@/components/dashboard/tramites-historico";

export default async function DashboardPage() {
  const usuario = await obtenerUsuarioAutenticado();
  if (!usuario) {
    redirect("/login");
  }

  const [stats, tramites] = await Promise.all([
    getDashboardStats(),
    getTramites()
  ]);

  const now = new Date();
  
  // Nombre del mes actual
  const monthName = new Intl.DateTimeFormat('es-ES', { month: 'long' }).format(now);
  
  // Fechas de la semana actual
  const day = now.getDay() || 7; 
  const startOfWeek = new Date(now);
  startOfWeek.setDate(now.getDate() - (day - 1));
  const endOfWeek = new Date(startOfWeek);
  endOfWeek.setDate(startOfWeek.getDate() + 6);
  
  const formatDateStr = (d: Date) => new Intl.DateTimeFormat('es-ES', { day: '2-digit', month: '2-digit' }).format(d);
  const weekRangeText = `${formatDateStr(startOfWeek)} al ${formatDateStr(endOfWeek)}`;

  // Serialize dates for client component
  const serializedTramites = tramites.map(t => ({
    id: t.id,
    tipo: t.tipo,
    estado: t.estado,
    createdAt: t.createdAt.toISOString(),
    vehiculo: {
      dominio: t.vehiculo.dominio,
      cliente: {
        nombre: t.vehiculo.cliente.nombre,
        apellido: t.vehiculo.cliente.apellido,
      }
    }
  }));

  return (
    <main className="min-h-screen bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-8">
        
        {/* Header */}
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold tracking-tight text-white">Hola, {usuario.name} 👋</h1>
          <p className="text-sm text-neutral-400">
            Aquí tienes un resumen de la actividad de tu perfil y estadísticas.
          </p>
        </div>

        {/* Estadísticas principales */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Total Trámites */}
          <div className="border border-neutral-800 rounded-sm p-6 bg-neutral-900 text-white">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-yellow-100 text-black">
                <FileText className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-neutral-400">Total Trámites</p>
                <h3 className="text-3xl font-bold tracking-tight text-white">{stats.totalTramites}</h3>
              </div>
            </div>
          </div>

          {/* Total Clientes */}
          <div className="border border-neutral-800 rounded-sm p-6 bg-neutral-900 text-white">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-yellow-100 text-black">
                <Users className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-neutral-400">Total Clientes</p>
                <h3 className="text-3xl font-bold tracking-tight text-white">{stats.totalClientes}</h3>
              </div>
            </div>
          </div>

          {/* Total Vehículos */}
          <div className="border border-neutral-800 rounded-sm p-6 bg-neutral-900 text-white">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-yellow-100 text-black">
                <Car className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-neutral-400">Total Vehículos</p>
                <h3 className="text-3xl font-bold tracking-tight text-white">{stats.totalVehiculos}</h3>
              </div>
            </div>
          </div>
        </div>

        {/* Actividad Reciente */}
        <div className="flex flex-col gap-6">
          <h2 className="text-xl font-bold tracking-tight text-white">Actividad Reciente</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Trámites Este Mes */}
            <div className="border border-neutral-800 rounded-sm p-6 bg-neutral-900">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-yellow-100 text-black">
                  <CalendarDays className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm font-medium text-neutral-400 capitalize">Trámites en {monthName}</p>
                  <div className="flex items-baseline gap-2">
                    <h3 className="text-4xl font-bold tracking-tight text-white">{stats.tramitesMes}</h3>
                    <span className="text-sm font-medium text-neutral-400">
                      {stats.tramitesMes === 1 ? 'trámite' : 'trámites'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Trámites Esta Semana */}
            <div className="border border-neutral-800 rounded-sm p-6 bg-neutral-900">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-yellow-100 text-black">
                  <Clock className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm font-medium text-neutral-400">Trámites esta semana ({weekRangeText})</p>
                  <div className="flex items-baseline gap-2">
                    <h3 className="text-4xl font-bold tracking-tight text-white">{stats.tramitesSemana}</h3>
                    <span className="text-sm font-medium text-neutral-400">
                      {stats.tramitesSemana === 1 ? 'trámite' : 'trámites'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Historial de Trámites */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold tracking-tight text-white">Historial de Trámites</h2>
            <Link href="/nuevo-tramite-completo" className="px-3 py-1.5 text-sm font-semibold rounded-sm bg-yellow-100 text-black hover:bg-yellow-200 transition-colors duration-150">
              + Nuevo Trámite
            </Link>
          </div>
          
          <TramitesHistorico tramites={serializedTramites} />
        </div>
      </div>
    </main>
  );
}
