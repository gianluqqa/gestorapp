import Link from "next/link";
import { getClientes } from "@/services/clientes/cliente.service";
import { Button } from "@/components/ui/button";
import { DeleteClienteButton } from "@/components/shared/delete-cliente-button";

export default async function ClientesPage() {
  const clientes = await getClientes();

  return (
    <main className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-6">

        {/* Header de sección */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-black">Gestión de Clientes</h1>
            <p className="text-sm text-neutral-500 mt-0.5">
              Listado de clientes registrados en el sistema.
            </p>
          </div>
          <Link href="/clientes/nuevo">
            <Button variant="primary">+ Nuevo Cliente</Button>
          </Link>
        </div>

        {/* Tabla */}
        <div className="border border-neutral-200 rounded-sm overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="bg-black border-b border-neutral-800">
              <tr>
                <th className="px-4 py-3 font-semibold text-white text-xs uppercase tracking-wide">Nombre y Apellido</th>
                <th className="px-4 py-3 font-semibold text-white text-xs uppercase tracking-wide">Documento</th>
                <th className="px-4 py-3 font-semibold text-white text-xs uppercase tracking-wide">CUIL</th>
                <th className="px-4 py-3 font-semibold text-white text-xs uppercase tracking-wide">Teléfono</th>
                <th className="px-4 py-3 font-semibold text-white text-xs uppercase tracking-wide">Email</th>
                <th className="px-4 py-3 font-semibold text-white text-xs uppercase tracking-wide text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {clientes.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-10 text-center text-neutral-400 text-sm">
                    No hay clientes registrados aún.
                  </td>
                </tr>
              ) : (
                clientes.map((cliente) => (
                  <tr key={cliente.id} className="hover:bg-neutral-50 transition-colors duration-100">
                    <td className="px-4 py-3 font-medium text-black">
                      {cliente.nombre} {cliente.apellido}
                    </td>
                    <td className="px-4 py-3 text-neutral-700">
                      {cliente.tipoDocumento} {cliente.numeroDocumento}
                    </td>
                    <td className="px-4 py-3 text-neutral-600">{cliente.cuil || "—"}</td>
                    <td className="px-4 py-3 text-neutral-600">{cliente.telefono || "—"}</td>
                    <td className="px-4 py-3 text-neutral-600">{cliente.email || "—"}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-2">
                        {/* Ver → amarillo pastel */}
                        <Link
                          href={`/clientes/${cliente.id}`}
                          className="px-2.5 py-1 text-xs font-semibold rounded-sm bg-yellow-100 text-black hover:bg-yellow-200 transition-colors duration-150"
                        >
                          Ver
                        </Link>
                        {/* Editar → negro */}
                        <Link
                          href={`/clientes/${cliente.id}/editar`}
                          className="px-2.5 py-1 text-xs font-semibold rounded-sm bg-black text-white hover:bg-neutral-800 transition-colors duration-150"
                        >
                          Editar
                        </Link>
                        {/* Eliminar → rojo */}
                        <DeleteClienteButton
                          id={cliente.id}
                          nombre={cliente.nombre}
                          apellido={cliente.apellido}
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
