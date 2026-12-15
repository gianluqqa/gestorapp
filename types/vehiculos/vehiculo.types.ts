import type { Vehiculo, Cliente } from "@/app/generated/prisma/client";

export type { Vehiculo };

export type VehiculoConCliente = Vehiculo & {
  cliente: Cliente;
};

export type CreateVehiculoInput = {
  dominio: string;
  marca: string;
  modelo: string;
  anio: number;
  tipo: string;
  clienteId: string;
  numeroMotor?: string | null;
  numeroChasis?: string | null;
};

export type UpdateVehiculoInput = Partial<CreateVehiculoInput>;
