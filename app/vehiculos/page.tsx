import Link from "next/link";
import { getVehiculos } from "@/services/vehiculos/vehiculo.service";
import { Button } from "@/components/ui/button";
import { DeleteVehiculoButton } from "@/components/shared/delete-vehiculo-button";
import { formatDate } from "@/lib/utils";

export default async function VehiculosPage() {
  const vehiculos = await getVehiculos();

  return (
    <main className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-6">

        {/* Header de sección */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-black">Gestión de Vehículos</h1>
            <p className="text-sm text-neutral-500 mt-0.5">
              Listado de vehículos registrados en el sistema.
            </p>
          </div>
          <Link href="/vehiculos/nuevo">
            <Button variant="primary">+ Nuevo Vehículo</Button>
          </Link>
        </div>

        {/* Tabla */}
        <div className="border border-neutral-200 rounded-sm overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="bg-black border-b border-neutral-800">
              <tr>
                <th className="px-4 py-3 font-semibold text-white text-xs uppercase tracking-wide">Dominio</th>
                <th className="px-4 py-3 font-semibold text-white text-xs uppercase tracking-wide">Marca y Modelo</th>
                <th className="px-4 py-3 font-semibold text-white text-xs uppercase tracking-wide">Año</th>
                <th className="px-4 py-3 font-semibold text-white text-xs uppercase tracking-wide">Tipo</th>
                <th className="px-4 py-3 font-semibold text-white text-xs uppercase tracking-wide">Cliente Titular</th>
                <th className="px-4 py-3 font-semibold text-white text-xs uppercase tracking-wide">Fecha de alta</th>
                <th className="px-4 py-3 font-semibold text-white text-xs uppercase tracking-wide text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {vehiculos.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-10 text-center text-neutral-400 text-sm">
                    No hay vehículos registrados aún.
                  </td>
                </tr>
              ) : (
                vehiculos.map((vehiculo) => (
                  <tr key={vehiculo.id} className="hover:bg-neutral-50 transition-colors duration-100">
                    <td className="px-4 py-3 font-mono font-bold text-black">{vehiculo.dominio}</td>
                    <td className="px-4 py-3 font-medium text-black">{vehiculo.marca} {vehiculo.modelo}</td>
                    <td className="px-4 py-3 text-neutral-600">{vehiculo.anio}</td>
                    <td className="px-4 py-3 text-neutral-600">{vehiculo.tipo}</td>
                    <td className="px-4 py-3">
                      <Link
                        href={`/clientes/${vehiculo.cliente.id}`}
                        className="font-medium text-black hover:underline"
                      >
                        {vehiculo.cliente.nombre} {vehiculo.cliente.apellido}
                      </Link>
                      <span className="text-xs text-neutral-500 block">
                        {vehiculo.cliente.tipoDocumento} {vehiculo.cliente.numeroDocumento}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-neutral-600">{formatDate(vehiculo.createdAt)}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-2">
                        {/* Ver → amarillo pastel */}
                        <Link
                          href={`/vehiculos/${vehiculo.id}`}
                          className="px-2.5 py-1 text-xs font-semibold rounded-sm bg-yellow-100 text-black hover:bg-yellow-200 transition-colors duration-150"
                        >
                          Ver
                        </Link>
                        {/* Editar → negro */}
                        <Link
                          href={`/vehiculos/${vehiculo.id}/editar`}
                          className="px-2.5 py-1 text-xs font-semibold rounded-sm bg-black text-white hover:bg-neutral-800 transition-colors duration-150"
                        >
                          Editar
                        </Link>
                        {/* Eliminar → rojo */}
                        <DeleteVehiculoButton
                          id={vehiculo.id}
                          dominio={vehiculo.dominio}
                          marca={vehiculo.marca}
                          modelo={vehiculo.modelo}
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
