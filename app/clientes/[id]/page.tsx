import Link from "next/link";
import { notFound } from "next/navigation";
import { getClienteById } from "@/services/clientes/cliente.service";
import { Button } from "@/components/ui/button";
import { DeleteClienteButton } from "@/components/shared/delete-cliente-button";
import { formatDate } from "@/lib/utils";

interface VerClientePageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function VerClientePage({ params }: VerClientePageProps) {
  const { id } = await params;
  const cliente = await getClienteById(id);

  if (!cliente) {
    notFound();
  }

  return (
    <main className="max-w-3xl mx-auto p-6 flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            {cliente.nombre} {cliente.apellido}
          </h1>
          <p className="text-sm text-gray-500">Detalles e información del cliente.</p>
        </div>
        <Link href="/clientes">
          <Button variant="outline">Volver al listado</Button>
        </Link>
      </div>

      <div className="border rounded-lg p-6 border-gray-200 dark:border-gray-800 bg-white dark:bg-zinc-950 flex flex-col gap-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-xs text-gray-500 font-medium block">Documento</span>
            <span className="font-semibold">{cliente.tipoDocumento} {cliente.numeroDocumento}</span>
          </div>

          <div>
            <span className="text-xs text-gray-500 font-medium block">CUIL</span>
            <span>{cliente.cuil || "No registrado"}</span>
          </div>

          <div>
            <span className="text-xs text-gray-500 font-medium block">Teléfono</span>
            <span>{cliente.telefono || "No registrado"}</span>
          </div>

          <div>
            <span className="text-xs text-gray-500 font-medium block">Email</span>
            <span>{cliente.email || "No registrado"}</span>
          </div>

          <div>
            <span className="text-xs text-gray-500 font-medium block">Domicilio</span>
            <span>{cliente.domicilio || "No registrado"}</span>
          </div>

          <div>
            <span className="text-xs text-gray-500 font-medium block">Localidad / Provincia</span>
            <span>
              {cliente.localidad || cliente.provincia
                ? `${cliente.localidad || ""}${cliente.localidad && cliente.provincia ? ", " : ""}${cliente.provincia || ""}`
                : "No registrado"}
            </span>
          </div>

          <div>
            <span className="text-xs text-gray-500 font-medium block">Fecha de alta</span>
            <span>{formatDate(cliente.createdAt)}</span>
          </div>

          <div>
            <span className="text-xs text-gray-500 font-medium block">Última actualización</span>
            <span>{formatDate(cliente.updatedAt)}</span>
          </div>
        </div>

        {cliente.notas && (
          <div className="border-t pt-4 border-gray-200 dark:border-gray-800">
            <span className="text-xs text-gray-500 font-medium block mb-1">Notas u observaciones</span>
            <p className="text-sm bg-gray-50 dark:bg-zinc-900 p-3 rounded-md text-gray-700 dark:text-gray-300">
              {cliente.notas}
            </p>
          </div>
        )}

        <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-800">
          <Link href={`/clientes/${cliente.id}/editar`}>
            <Button variant="primary">Editar Cliente</Button>
          </Link>
          <DeleteClienteButton
            id={cliente.id}
            nombre={cliente.nombre}
            apellido={cliente.apellido}
          />
        </div>
      </div>
    </main>
  );
}
