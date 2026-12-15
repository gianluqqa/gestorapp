# GestorApp

Sistema de gestión para gestoría del automotor en Argentina. Permite administrar usuarios, clientes, vehículos y trámites de forma centralizada.

## Stack Tecnológico

- **Framework**: Next.js 16 (App Router)
- **Lenguaje**: TypeScript
- **ORM**: Prisma 7
- **Base de datos**: PostgreSQL
- **Estilos**: TailwindCSS 4
- **Validación**: Validación manual con TypeScript

## Estructura del Proyecto

```
gestorapp/
├── app/                    # Páginas y rutas de Next.js
│   ├── clientes/          # Gestión de clientes
│   ├── usuarios/          # Gestión de usuarios
│   ├── vehiculos/         # Gestión de vehículos
│   ├── tramites/          # Gestión de trámites
│   ├── layout.tsx         # Layout raíz
│   └── page.tsx           # Página de inicio
├── components/            # Componentes React
│   ├── shared/            # Componentes compartidos
│   └── ui/                # Componentes UI base
├── services/              # Lógica de negocio
│   ├── clientes/          # Servicio de clientes
│   ├── usuarios/          # Servicio de usuarios
│   ├── vehiculos/         # Servicio de vehículos
│   └── tramites/          # Servicio de trámites
├── schemas/               # Validaciones
│   ├── clientes/          # Validación de clientes
│   ├── usuarios/          # Validación de usuarios
│   ├── vehiculos/         # Validación de vehículos
│   └── tramites/          # Validación de trámites
├── types/                 # Tipos TypeScript
│   ├── clientes/          # Tipos de clientes
│   ├── usuarios/          # Tipos de usuarios
│   ├── vehiculos/         # Tipos de vehículos
│   └── tramites/          # Tipos de trámites
├── lib/                   # Utilidades compartidas
│   ├── prisma.ts          # Cliente de Prisma
│   ├── utils.ts           # Funciones utilitarias
│   ├── validation.types.ts # Tipos de validación
│   └── form.types.ts      # Tipos de formulario
├── prisma/                # Configuración de Prisma
│   ├── schema.prisma      # Esquema de base de datos
│   └── migrations/        # Migraciones
└── public/                # Archivos estáticos
```

## Instalación

```bash
npm install
```

## Configuración

1. Copiar `.env.example` a `.env` (si existe)
2. Configurar la variable `DATABASE_URL` con la conexión a PostgreSQL

## Ejecutar en Desarrollo

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:3000`

## Ejecutar Migraciones (Desarrollo)

```bash
npx prisma migrate dev
```

## Arquitectura

El flujo de datos sigue este patrón:

```
Next.js (App Router)
   ↓
Server Actions
   ↓
Services (lógica de negocio)
   ↓
Prisma (ORM)
   ↓
PostgreSQL
```

## Convenciones de Nombres

- **Entidades**: Español (Usuario, Cliente, Vehiculo, Tramite)
- **Variables**: camelCase (nombreCliente, numeroDocumento)
- **Funciones**: camelCase con verbo (crearCliente, obtenerUsuarioPorId)
- **Componentes**: PascalCase (UsuarioForm, ClienteForm)
- **Archivos**: kebab-case o camelCase según contexto

## Agregar un Nuevo Módulo

Para agregar un nuevo módulo (ej: Documento):

1. Crear modelo en `prisma/schema.prisma`
2. Ejecutar migración: `npx prisma migrate dev`
3. Crear tipos en `types/documentos/documento.types.ts`
4. Crear validaciones en `schemas/documentos/documento.schema.ts`
5. Crear servicio en `services/documentos/documento.service.ts`
6. Crear Server Actions en `services/documentos/documento.actions.ts`
7. Crear páginas en `app/documentos/`
8. Crear componentes en `components/` si es necesario
