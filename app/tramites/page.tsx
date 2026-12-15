import Link from "next/link";
import { getTramites } from "@/services/tramites/tramite.service";
import { Button } from "@/components/ui/button";
import { DeleteTramiteButton } from "@/components/shared/delete-tramite-button";
import { formatDate } from "@/lib/utils";
import { tipoTramiteLabels, estadoTramiteLabels } from "@/types/tramites/tramite.types";

export default async function TramitesPage() {
  const tramites = await getTramites();

  return (
    <main className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-6">

        {/* Header de sección */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-black">Gestión de Trámites</h1>
            <p className="text-sm text-neutral-500 mt-0.5">
              Listado de trámites registrados en el sistema.
            </p>
          </div>
          <Link href="/tramites/nuevo">
            <Button variant="primary">+ Nuevo Trámite</Button>
          </Link>
        </div>

        {/* Tabla */}
        <div className="border border-neutral-200 rounded-sm overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="bg-black border-b border-neutral-800">
              <tr>
                <th className="px-4 py-3 font-semibold text-white text-xs uppercase tracking-wide">Dominio</th>
                <th className="px-4 py-3 font-semibold text-white text-xs uppercase tracking-wide">Cliente</th>
                <th className="px-4 py-3 font-semibold text-white text-xs uppercase tracking-wide">Tipo de Trámite</th>
                <th className="px-4 py-3 font-semibold text-white text-xs uppercase tracking-wide">Estado</th>
                <th className="px-4 py-3 font-semibold text-white text-xs uppercase tracking-wide">Fecha de Inicio</th>
                <th className="px-4 py-3 font-semibold text-white text-xs uppercase tracking-wide">Fecha de Finalización</th>
                <th className="px-4 py-3 font-semibold text-white text-xs uppercase tracking-wide text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {tramites.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-10 text-center text-neutral-400 text-sm">
                    No hay trámites registrados aún.
                  </td>
                </tr>
              ) : (
                tramites.map((tramite) => (
                  <tr key={tramite.id} className="hover:bg-neutral-50 transition-colors duration-100">
                    <td className="px-4 py-3 font-mono font-bold text-black">{tramite.vehiculo.dominio}</td>
                    <td className="px-4 py-3">
                      <Link
                        href={`/clientes/${tramite.vehiculo.cliente.id}`}
                        className="font-medium text-black hover:underline"
                      >
                        {tramite.vehiculo.cliente.nombre} {tramite.vehiculo.cliente.apellido}
                      </Link>
                    </td>
                    <td className="px-4 py-3 text-neutral-600">{tipoTramiteLabels[tramite.tipo] || tramite.tipo}</td>
                    <td className="px-4 py-3 text-neutral-600">{estadoTramiteLabels[tramite.estado] || tramite.estado}</td>
                    <td className="px-4 py-3 text-neutral-600">{formatDate(tramite.fechaInicio)}</td>
                    <td className="px-4 py-3 text-neutral-600">
                      {tramite.fechaFinalizacion ? formatDate(tramite.fechaFinalizacion) : "-"}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-2">
                        {/* Ver → amarillo pastel */}
                        <Link
                          href={`/tramites/${tramite.id}`}
                          className="px-2.5 py-1 text-xs font-semibold rounded-sm bg-yellow-100 text-black hover:bg-yellow-200 transition-colors duration-150"
                        >
                          Ver
                        </Link>
                        {/* Editar → negro */}
                        <Link
                          href={`/tramites/${tramite.id}/editar`}
                          className="px-2.5 py-1 text-xs font-semibold rounded-sm bg-black text-white hover:bg-neutral-800 transition-colors duration-150"
                        >
                          Editar
                        </Link>
                        {/* Eliminar → rojo */}
                        <DeleteTramiteButton
                          id={tramite.id}
                          tipo={tramite.tipo}
                          dominio={tramite.vehiculo.dominio}
                        />
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
