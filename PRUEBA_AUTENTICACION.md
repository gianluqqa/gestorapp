# Prueba de autenticación y aislamiento de datos

## Instrucciones para la prueba obligatoria

El servidor de desarrollo está corriendo en http://localhost:3000

### Paso 1: Crear Usuario A

1. Navega a http://localhost:3000/registro
2. Regístrate con los siguientes datos:
   - Nombre: Juan
   - Apellido: Pérez
   - Email: juan.perez@test.com
   - Contraseña: password123
3. Serás redirigido automáticamente al login

### Paso 2: Login con Usuario A

1. Ingresa con:
   - Email: juan.perez@test.com
   - Contraseña: password123
2. Serás redirigido a /clientes

### Paso 3: Crear datos para Usuario A

1. **Crear Cliente A:**
   - Ve a /clientes
   - Crea un nuevo cliente con:
     - Nombre: Carlos
     - Apellido: López
     - Tipo documento: DNI
     - Número documento: 12345678
     - CUIL: 20-12345678-9
     - Teléfono: 11-1234-5678
     - Email: carlos@test.com
   - Guarda el ID del cliente creado (se muestra en la URL)

2. **Crear Vehículo A:**
   - Ve a /vehiculos
   - Crea un nuevo vehículo con:
     - Dominio: AA123BB
     - Marca: Ford
     - Modelo: Fiesta
     - Año: 2020
     - Tipo: Automóvil
     - Cliente: selecciona Carlos López
     - Número motor: ABC123
     - Número chasis: XYZ789
   - Guarda el ID del vehículo creado

3. **Crear Trámite A:**
   - Ve a /tramites
   - Crea un nuevo trámite con:
     - Vehículo: selecciona AA123BB
     - Tipo: Transferencia de dominio
     - Estado: Pendiente
     - Aranceles DNRPA: 5000
     - Honorarios: 10000
   - Guarda el ID del trámite creado

### Paso 4: Logout de Usuario A

1. Haz clic en "Cerrar sesión" en el header (arriba a la derecha)
2. Serás redirigido a /login

### Paso 5: Crear Usuario B

1. Navega a http://localhost:3000/registro
2. Regístrate con los siguientes datos:
   - Nombre: María
   - Apellido: García
   - Email: maria.garcia@test.com
   - Contraseña: password456
3. Serás redirigido al login

### Paso 6: Login con Usuario B

1. Ingresa con:
   - Email: maria.garcia@test.com
   - Contraseña: password456
2. Serás redirigido a /clientes

### Paso 7: Verificar aislamiento - Usuario B

**Verificar que NO puede ver datos de Usuario A:**

1. **Clientes:**
   - Ve a /clientes
   - NO deberías ver a Carlos López
   - La lista debe estar vacía o mostrar solo clientes de María

2. **Vehículos:**
   - Ve a /vehículos
   - NO deberías ver AA123BB Ford Fiesta
   - La lista debe estar vacía o mostrar solo vehículos de María

3. **Trámites:**
   - Ve a /tramites
   - NO deberías ver el trámite de transferencia de AA123BB
   - La lista debe estar vacía o mostrar solo trámites de María

**Intentar acceder directamente (debería fallar):**

1. Intenta acceder directamente a:
   - /clientes/[ID-del-cliente-de-Juan]
   - /vehiculos/[ID-del-vehiculo-de-Juan]
   - /tramites/[ID-del-tramite-de-Juan]
2. Deberías recibir un error o no encontrar el registro

### Paso 8: Crear datos para Usuario B

1. **Crear Cliente B:**
   - Ve a /clientes
   - Crea un nuevo cliente con:
     - Nombre: Ana
     - Apellido: Martínez
     - Tipo documento: DNI
     - Número documento: 87654321
     - CUIL: 27-87654321-0
     - Teléfono: 11-8765-4321
     - Email: ana@test.com

2. **Crear Vehículo B:**
   - Ve a /vehiculos
   - Crea un nuevo vehículo con:
     - Dominio: CC456DD
     - Marca: Toyota
     - Modelo: Corolla
     - Año: 2021
     - Tipo: Automóvil
     - Cliente: selecciona Ana Martínez
     - Número motor: DEF456
     - Número chasis: UVW123

3. **Crear Trámite B:**
   - Ve a /tramites
   - Crea un nuevo trámite con:
     - Vehículo: selecciona CC456DD
     - Tipo: Inscripción inicial 0 km
     - Estado: En curso
     - Aranceles DNRPA: 3000
     - Honorarios: 8000

### Paso 9: Logout de Usuario B y login con Usuario A

1. Haz clic en "Cerrar sesión"
2. Login con juan.perez@test.com / password123

### Paso 10: Verificar aislamiento - Usuario A

**Verificar que Usuario A solo ve sus datos:**

1. **Clientes:**
   - Ve a /clientes
   - DEBERÍAS ver a Carlos López
   - NO deberías ver a Ana Martínez

2. **Vehículos:**
   - Ve a /vehiculos
   - DEBERÍAS ver AA123BB Ford Fiesta
   - NO deberías ver CC456DD Toyota Corolla

3. **Trámites:**
   - Ve a /tramites
   - DEBERÍAS ver el trámite de transferencia de AA123BB
   - NO deberías ver el trámite de inscripción de CC456DD

## Checklist de verificación

### Usuario A (juan.perez@test.com)
- [ ] Puede ver Cliente A (Carlos López)
- [ ] Puede ver Vehículo A (AA123BB)
- [ ] Puede ver Trámite A (Transferencia)
- [ ] Puede editar sus datos
- [ ] Puede eliminar sus datos
- [ ] NO puede ver Cliente B (Ana Martínez)
- [ ] NO puede ver Vehículo B (CC456DD)
- [ ] NO puede ver Trámite B (Inscripción)
- [ ] NO puede modificar registros de B
- [ ] NO puede eliminar registros de B

### Usuario B (maria.garcia@test.com)
- [ ] Puede ver Cliente B (Ana Martínez)
- [ ] Puede ver Vehículo B (CC456DD)
- [ ] Puede ver Trámite B (Inscripción)
- [ ] Puede editar sus datos
- [ ] Puede eliminar sus datos
- [ ] NO puede ver Cliente A (Carlos López)
- [ ] NO puede ver Vehículo A (AA123BB)
- [ ] NO puede ver Trámite A (Transferencia)
- [ ] NO puede modificar registros de A
- [ ] NO puede eliminar registros de A

### Funcionalidades generales
- [ ] Registro funciona correctamente
- [ ] Login funciona correctamente
- [ ] Logout funciona correctamente
- [ ] Sesión persiste al navegar
- [ ] Rutas protegidas redirigen a login si no autenticado
- [ ] TypeScript sin errores
- [ ] ESLint sin errores críticos
- [ ] `npm run dev` funciona sin errores

## Resultado esperado

Si todos los ítems del checklist están marcados, la implementación de autenticación y aislamiento de datos es correcta.
