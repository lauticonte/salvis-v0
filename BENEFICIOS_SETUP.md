# Sistema de Beneficios - Guía de Configuración

## Resumen

Se ha implementado un sistema completo de beneficios para clientes de Salvis con:

- **Página de beneficios** (`/beneficios`) - **PÚBLICA**, visible para todos
- **Panel de administración** (`/admin`) - Protegido, solo para admins
- **Autenticación** - Solo para el panel de administración

## Estructura

```
app/
├── admin/
│   ├── login/              # Login para admin
│   ├── page.tsx            # Dashboard admin
│   └── beneficios/         # CRUD de beneficios
└── beneficios/             # Página PÚBLICA de beneficios

components/
├── auth/                   # Componentes de autenticación
├── benefits/               # Componentes de beneficios
└── admin/                  # Componentes del panel admin
```

## Configuración Inicial

### 1. Variables de Entorno

El archivo `.env.local` ya está creado con las credenciales de Supabase:

```env
NEXT_PUBLIC_SUPABASE_URL=https://nkkcsnkncssmlsmdexvx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGci...
```

### 2. Crear Usuario Admin

**Opción A: Usando el Dashboard de Supabase**

1. Ve a https://supabase.com/dashboard/project/nkkcsnkncssmlsmdexvx/auth/users
2. Click en "Add user" > "Create new user"
3. Ingresa email y contraseña
4. Una vez creado, ve a la tabla `profiles` en el SQL Editor y ejecuta:

```sql
UPDATE profiles SET role = 'admin' WHERE email = 'tu-email@ejemplo.com';
```

**Opción B: Usando SQL directamente**

En el SQL Editor de Supabase (https://supabase.com/dashboard/project/nkkcsnkncssmlsmdexvx/sql/new):

```sql
-- Primero crea el usuario manualmente en Authentication > Users
-- Luego actualiza su rol:
UPDATE profiles SET role = 'admin' WHERE email = 'tu-email@ejemplo.com';
```

### 3. Probar el Sistema

1. **Servidor de desarrollo**: Debería estar corriendo en `http://localhost:3001`

2. **Ver beneficios (público)**:
   - Ve a `http://localhost:3001/beneficios`
   - ¡No requiere login! Es visible para todos

3. **Acceder al admin**:
   - Ve a `http://localhost:3001/admin/login`
   - Usa las credenciales del usuario admin creado

## Funcionalidades del Panel Admin

### Dashboard (`/admin`)
- Estadísticas de beneficios
- Acceso rápido a beneficios recientes

### Gestión de Beneficios (`/admin/beneficios`)
- **Listar** todos los beneficios
- **Crear** nuevos beneficios con:
  - Título y descripción
  - Categoría (Gastronomía, Salud, etc.)
  - Porcentaje de descuento
  - Imagen (URL)
  - Partner/Socio
  - Fecha de validez
  - Estado activo/inactivo
- **Editar** beneficios existentes
- **Eliminar** beneficios
- **Activar/Desactivar** beneficios rápidamente

## Base de Datos

### Tabla `benefits`
| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | ID único |
| title | TEXT | Título del beneficio |
| description | TEXT | Descripción |
| image_url | TEXT | URL de imagen |
| category | TEXT | Categoría |
| discount_percentage | INT | % de descuento |
| partner_name | TEXT | Nombre del socio |
| partner_logo_url | TEXT | Logo del socio |
| terms_and_conditions | TEXT | T&C |
| valid_until | DATE | Fecha de validez |
| is_active | BOOL | Estado |
| sort_order | INT | Orden |

### Tabla `profiles`
| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | ID del usuario |
| email | TEXT | Email |
| role | TEXT | 'client' o 'admin' |
| full_name | TEXT | Nombre completo |

## Seguridad

- **Row Level Security (RLS)** habilitado
- **Beneficios activos son públicos** (cualquiera puede verlos)
- Solo admins pueden crear/editar/eliminar
- Middleware protege solo rutas `/admin/*`

## URLs del Sistema

| URL | Descripción |
|-----|-------------|
| `/beneficios` | Página de beneficios (PÚBLICA) |
| `/admin/login` | Login para admin |
| `/admin` | Dashboard admin (requiere admin) |
| `/admin/beneficios` | Gestión de beneficios |
| `/admin/beneficios/nuevo` | Crear beneficio |
| `/admin/beneficios/[id]` | Editar beneficio |

## Supabase Dashboard

- **URL del proyecto**: https://supabase.com/dashboard/project/nkkcsnkncssmlsmdexvx
- **Auth/Users**: Gestionar usuarios
- **Table Editor**: Ver/editar datos
- **SQL Editor**: Ejecutar queries

