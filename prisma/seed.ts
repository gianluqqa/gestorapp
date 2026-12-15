/**
 * TÍTULO: Seed de tipos de documento
 *
 * DESCRIPCIÓN:
 * Carga inicial del catálogo de tipos de documento.
 * Es idempotente: solo crea documentos que no existen.
 * No borra ni modifica datos existentes.
 */

import "dotenv/config";
import { PrismaClient } from "@/app/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import pg from "pg";

const connectionString = process.env.DATABASE_URL;
const pool = new pg.Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

const tiposDocumentoIniciales = [
  { nombre: "DNI comprador", descripcion: "Documento Nacional de Identidad del comprador" },
  { nombre: "DNI vendedor", descripcion: "Documento Nacional de Identidad del vendedor" },
  { nombre: "CUIL comprador", descripcion: "Código Único de Identificación Laboral del comprador" },
  { nombre: "CUIL vendedor", descripcion: "Código Único de Identificación Laboral del vendedor" },
  { nombre: "CUIT", descripcion: "Clave Única de Identificación Tributaria" },
  { nombre: "Título del automotor", descripcion: "Título de propiedad del vehículo" },
  { nombre: "Cédula de identificación", descripcion: "Cédula de identificación del vehículo" },
  { nombre: "Cédula adicional", descripcion: "Cédula adicional para vehículos con más de un titular" },
  { nombre: "Formulario 08 - 1 parte", descripcion: "Formulario 08 primera parte para transferencia" },
  { nombre: "Formulario 08 - 2 partes", descripcion: "Formulario 08 segunda parte para transferencia" },
  { nombre: "Formulario Certificado - 1 parte", descripcion: "Formulario de certificado primera parte" },
  { nombre: "Formulario Certificado - 2 partes", descripcion: "Formulario de certificado segunda parte" },
  { nombre: "Verificación policial", descripcion: "Certificado de verificación policial del vehículo" },
  { nombre: "Informe de dominio", descripcion: "Informe de dominio del vehículo" },
  { nombre: "Certificado de dominio", descripcion: "Certificado de dominio del vehículo" },
  { nombre: "Denuncia de venta", descripcion: "Formulario de denuncia de venta" },
  { nombre: "Denuncia de compra", descripcion: "Formulario de denuncia de compra" },
  { nombre: "Poder", descripcion: "Poder otorgado para realizar el trámite" },
  { nombre: "Constancia de CUIT", descripcion: "Constancia de inscripción en AFIP" },
  { nombre: "Documentación societaria", descripcion: "Documentación de la sociedad comercial" },
  { nombre: "Contrato de prenda", descripcion: "Contrato de prenda vehicular" },
  { nombre: "Levantamiento de prenda", descripcion: "Constancia de levantamiento de prenda" },
  { nombre: "Comprobante de pago", descripcion: "Comprobante de pago del trámite" },
  { nombre: "Constancia de domicilio", descripcion: "Constancia de domicilio del titular" },
];

async function main() {
  console.log("🌱 Iniciando seed de tipos de documento...");

  for (const tipo of tiposDocumentoIniciales) {
    const existente = await prisma.tipoDocumento.findUnique({
      where: { nombre: tipo.nombre },
    });

    if (existente) {
      console.log(`⏭️  Ya existe: ${tipo.nombre}`);
    } else {
      await prisma.tipoDocumento.create({
        data: tipo,
      });
      console.log(`✅ Creado: ${tipo.nombre}`);
    }
  }

  console.log("🎉 Seed completado exitosamente.");
}

main()
  .catch((e) => {
    console.error("❌ Error durante la seed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
