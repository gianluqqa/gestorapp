import { notFound } from "next/navigation";
import { getClienteById } from "@/services/clientes/cliente.service";
import { EditarClienteForm } from "./editar-cliente-form";

interface EditarClientePageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function EditarClientePage({ params }: EditarClientePageProps) {
  const { id } = await params;
  const cliente = await getClienteById(id);

  if (!cliente) {
    notFound();
  }

  return <EditarClienteForm cliente={cliente} />;
}
