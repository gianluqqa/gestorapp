import Link from "next/link";
import { notFound } from "next/navigation";
import { getVehiculoById } from "@/services/vehiculos/vehiculo.service";
import { Button } from "@/components/ui/button";
import { DeleteVehiculoButton } from "@/components/shared/delete-vehiculo-button";
import { formatDate } from "@/lib/utils";

interface VerVehiculoPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function VerVehiculoPage({ params }: VerVehiculoPageProps) {
  const { id } = await params;
  const vehiculo = await getVehiculoById(id);

  if (!vehiculo) {
    notFound();
  }

  return (
    <main className="max-w-3xl mx-auto p-6 flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            {vehiculo.marca} {vehiculo.modelo} ({vehiculo.dominio})
          </h1>
          <p className="text-sm text-gray-500">Detalles e información completa del vehículo.</p>
        </div>
        <Link href="/vehiculos">
          <Button variant="outline">Volver al listado</Button>
        </Link>
      </div>

      <div className="border rounded-lg p-6 border-gray-200 dark:border-gray-800 bg-white dark:bg-zinc-950 flex flex-col gap-6">
        {/* Datos del Vehículo */}
        <div className="flex flex-col gap-3">
          <h2 className="text-base font-semibold border-b pb-2 border-gray-200 dark:border-gray-800">
            Ficha del Vehículo
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-xs text-gray-500 font-medium block">Dominio / Patente</span>
              <span className="font-mono font-bold text-base">{vehiculo.dominio}</span>
            </div>

            <div>
              <span className="text-xs text-gray-500 font-medium block">Marca y Modelo</span>
              <span className="font-medium">{vehiculo.marca} {vehiculo.modelo}</span>
            </div>

            <div>
              <span className="text-xs text-gray-500 font-medium block">Año</span>
              <span>{vehiculo.anio}</span>
            </div>

            <div>
              <span className="text-xs text-gray-500 font-medium block">Tipo</span>
              <span>{vehiculo.tipo}</span>
            </div>

            <div>
              <span className="text-xs text-gray-500 font-medium block">Número de Motor</span>
              <span className={vehiculo.numeroMotor ? "font-mono" : "text-gray-400 italic"}>
                {vehiculo.numeroMotor || "Aún no fue informado"}
              </span>
            </div>

            <div>
              <span className="text-xs text-gray-500 font-medium block">Número de Chasis</span>
              <span className={vehiculo.numeroChasis ? "font-mono" : "text-gray-400 italic"}>
                {vehiculo.numeroChasis || "Aún no fue informado"}
              </span>
            </div>

            <div>
              <span className="text-xs text-gray-500 font-medium block">Fecha de registro</span>
              <span>{formatDate(vehiculo.createdAt)}</span>
            </div>

            <div>
              <span className="text-xs text-gray-500 font-medium block">Última actualización</span>
              <span>{formatDate(vehiculo.updatedAt)}</span>
            </div>
          </div>
        </div>

        {/* Datos del Cliente Titular */}
        <div className="flex flex-col gap-3 pt-2">
          <h2 className="text-base font-semibold border-b pb-2 border-gray-200 dark:border-gray-800">
            Cliente Titular Asociado
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-xs text-gray-500 font-medium block">Nombre y Apellido</span>
              <Link
                href={`/clientes/${vehiculo.cliente.id}`}
                className="font-medium text-blue-600 hover:underline dark:text-blue-400"
              >
                {vehiculo.cliente.nombre} {vehiculo.cliente.apellido}
              </Link>
            </div>

            <div>
              <span className="text-xs text-gray-500 font-medium block">Documento</span>
              <span>{vehiculo.cliente.tipoDocumento} {vehiculo.cliente.numeroDocumento}</span>
            </div>

            <div>
              <span className="text-xs text-gray-500 font-medium block">CUIL</span>
              <span>{vehiculo.cliente.cuil || "No informado"}</span>
            </div>

            <div>
              <span className="text-xs text-gray-500 font-medium block">Teléfono / Email</span>
              <span>
                {vehiculo.cliente.telefono || vehiculo.cliente.email
                  ? `${vehiculo.cliente.telefono || ""}${vehiculo.cliente.telefono && vehiculo.cliente.email ? " / " : ""}${vehiculo.cliente.email || ""}`
                  : "No informado"}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-800">
          <Link href={`/vehiculos/${vehiculo.id}/editar`}>
            <Button variant="primary">Editar Vehículo</Button>
          </Link>
          <DeleteVehiculoButton
            id={vehiculo.id}
            dominio={vehiculo.dominio}
            marca={vehiculo.marca}
            modelo={vehiculo.modelo}
          />
        </div>
      </div>
    </main>
  );
}
