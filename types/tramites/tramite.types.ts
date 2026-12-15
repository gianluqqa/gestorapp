import type { Tramite, Vehiculo, Cliente, TipoTramite, EstadoTramite, TramiteDocumento, TipoDocumento } from "@/app/generated/prisma/client";

export type { Tramite };

export type TramiteConVehiculo = Tramite & {
  vehiculo: Vehiculo & {
    cliente: Cliente;
  };
};

export type TramiteConDocumentos = TramiteConVehiculo & {
  documentos: (TramiteDocumento & {
    tipoDocumento: TipoDocumento;
  })[];
};

export type CreateTramiteInput = {
  vehiculoId: string;
  tipo: TipoTramite;
  estado: EstadoTramite;
  observaciones?: string;
  arancelesDnrpa: number;
  honorarios: number;
  documentos?: string[];
};

export type UpdateTramiteInput = {
  vehiculoId?: string;
  tipo?: TipoTramite;
  estado?: EstadoTramite;
  observaciones?: string;
  fechaFinalizacion?: Date | null;
  arancelesDnrpa?: number;
  honorarios?: number;
  documentos?: string[];
};

export const tipoTramiteLabels: Record<string, string> = {
  TRANSFERENCIA_DOMINIO: "Transferencia de dominio",
  INSCRIPCION_INICIAL_0KM: "Inscripción inicial 0 km",
  INFORME_DOMINIO: "Informe de dominio",
  INFORME_DOMINIO_URGENTE: "Informe de dominio urgente",
  INFORME_HISTORICO_DOMINIO: "Informe histórico de dominio",
  CERTIFICADO_DOMINIO: "Certificado de dominio",
  CERTIFICADO_TRANSFERENCIA: "Certificado de transferencia",
  INFORME_ESTADO_DOMINIO_NOMINAL: "Informe de estado de dominio nominal",

  CAMBIO_RADICACION: "Cambio de radicación",
  CAMBIO_DOMICILIO_TITULAR: "Cambio de domicilio del titular",
  CAMBIO_DENOMINACION_SOCIAL: "Cambio de denominación social",
  CAMBIO_USO: "Cambio de uso",
  MODIFICACION_CARROCERIA: "Modificación de carrocería",

  DUPLICADO_TITULO: "Duplicado de título",
  DUPLICADO_CEDULA: "Duplicado de cédula",
  CEDULA_ADICIONAL: "Cédula adicional",
  RENOVACION_CEDULA: "Renovación de cédula",
  REVOCACION_CEDULA_AUTORIZADO: "Revocación de cédula para autorizado a conducir",

  DUPLICADO_CHAPA_PATENTE: "Duplicado de chapa patente",

  DENUNCIA_VENTA: "Denuncia de venta",
  DENUNCIA_COMPRA: "Denuncia de compra",
  DENUNCIA_ROBO_HURTO: "Denuncia de robo/hurto",
  COMUNICACION_RECUPERO: "Comunicación de recupero",

  BAJA_AUTOMOTOR: "Baja del automotor",

  ASIGNACION_CODIFICACION_MOTOR_CHASIS: "Asignación/codificación de motor y/o chasis",

  PRENDA: "Prenda",
  MODIFICACION_PRENDA: "Modificación de prenda",
  CANCELACION_PRENDA: "Cancelación de prenda",

  CANCELACION_LEASING: "Cancelación de leasing",

  CERTIFICADO_OTRAS_CONSTANCIAS_REGISTRALES: "Certificado de otras constancias registrales",

  VERIFICACION_POLICIAL: "Verificación policial",

  OTRO_TRAMITE: "Otro trámite",
};

export const estadoTramiteLabels: Record<string, string> = {
  PENDIENTE: "Pendiente",
  EN_CURSO: "En curso",
  OBSERVADO: "Observado",
  FINALIZADO: "Finalizado",
  CANCELADO: "Cancelado",
};
