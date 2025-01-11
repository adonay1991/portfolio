# Guía de Desarrollo Local

## Requisitos Previos

- [Bun](https://bun.sh/) - Gestor de paquetes y runtime
- [Docker](https://www.docker.com/) - Para Supabase local
- [VSCode](https://code.visualstudio.com/) (recomendado)

## Configuración Inicial

1. **Clonar el repositorio**
   ```bash
   git clone <repository-url>
   cd petruarakiss
   ```

2. **Instalar dependencias**
   ```bash
   bun install
   ```

3. **Configurar variables de entorno**
   ```bash
   cp .env.example .env
   ```
   Edita `.env` con tus credenciales locales.

## Base de Datos y Supabase

### Iniciar Supabase Local

1. **Iniciar los servicios**
   ```bash
   bun supabase:start
   ```
   Esto iniciará:
   - PostgreSQL en `localhost:54322`
   - Studio en `http://localhost:54323`
   - API REST en `http://localhost:54321`

2. **Verificar el estado**
   ```bash
   bun supabase:status
   ```

### Gestión de la Base de Datos

1. **Generar migraciones**
   ```bash
   bun db:generate
   ```
   Las migraciones se generan en `./drizzle/`

2. **Aplicar cambios**
   ```bash
   bun db:push
   ```

3. **Ver la base de datos (opcional)**
   ```bash
   bun db:studio
   ```
   Abre el Drizzle Studio en `http://localhost:4983`

## Desarrollo

1. **Iniciar el entorno de desarrollo**
   ```bash
   # En una terminal
   bun supabase:start
   
   # En otra terminal
   bun dev
   ```

2. **URLs importantes**
   - Frontend: `http://localhost:3000`
   - Supabase Studio: `http://localhost:54323`
   - API: `http://localhost:54321`

## Estructura del Proyecto

```
📦 petruarakiss
 ├ 📂 src
 │  ├ 📂 db
 │  │  ├ 📜 schema.ts    # Definición de tablas
 │  │  └ 📜 index.ts     # Configuración de la conexión
 │  └ 📂 app
 ├ 📂 drizzle            # Migraciones generadas
 ├ 📜 drizzle.config.ts  # Configuración de Drizzle
 └ 📜 .env               # Variables de entorno
```

## Sistema de Tracking

El proyecto incluye tracking de:
- Eventos generales (pageviews, clicks)
- Progreso en formularios
- Lecturas del blog

### Tablas Principales

1. **leads**
   - Información de usuarios/visitantes
   - Datos de contacto y comportamiento

2. **events**
   - Tracking general de eventos
   - Pageviews, clicks, interacciones

3. **form_submissions**
   - Submissions completas de formularios
   - Estado y detalles de cada submission

4. **form_progress**
   - Tracking del progreso en formularios
   - Tiempo en cada paso

5. **blog_reads**
   - Tracking de lecturas del blog
   - Tiempo de lectura y engagement

## Comandos Útiles

```bash
# Desarrollo
bun dev                 # Iniciar Next.js
bun lint                # Ejecutar linter

# Base de datos
bun db:generate        # Generar migraciones
bun db:push           # Aplicar cambios
bun db:studio         # Ver GUI de la base de datos

# Supabase
bun supabase:start    # Iniciar servicios
bun supabase:stop     # Detener servicios
bun supabase:status   # Ver estado
```

## Troubleshooting

### Problemas Comunes

1. **Error de conexión a la base de datos**
   - Verifica que Supabase esté corriendo (`bun supabase:status`)
   - Comprueba las credenciales en `.env`

2. **Error en migraciones**
   - Limpia la base de datos local si es necesario
   - Regenera las migraciones

3. **Servicios no disponibles**
   - Reinicia Docker
   - Reinicia los servicios de Supabase 