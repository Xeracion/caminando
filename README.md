# Caminando.lat

Plataforma editorial de oportunidades internacionales para latinoamericanos —
becas, trabajo y rutas de migración. Un proyecto de Pam Guerrero.

Este repositorio contiene la Fase 2: la implementación en código (Next.js +
Tailwind) de la estrategia de marca, producto, SEO y motor de contenido
definida previamente. Incluye la Home completa y tres páginas piloto:
`/oportunidades` (directorio maestro), `/paises/[slug]` (hub país, ejemplo
`/paises/espana`) e `/historias`.

## Empezar

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Decisiones clave implementadas

- **Sistema de diseño** en `app/globals.css` (tokens de Tailwind v4): burgundy
  `#5D101D` sobre blanco, Newsreader para titulares y Hanken Grotesk para el
  resto, autoalojadas con `next/font`.
- **Estado de cada convocatoria** (`lib/lifecycle.ts`): abierta, próxima o
  cerrada según sus fechas. Una convocatoria cerrada se conserva y sugiere
  alternativas vigentes.
- **Búsqueda** (`lib/search.ts`): filtros combinables que viven en la URL. Una
  beca que no declara un dato aparece como "por confirmar", nunca como
  coincidencia.
- **Contenido en el repositorio** (`lib/data/seed/`): becas, historias, guías,
  países y textos. Cada cambio publicado en `main` actualiza la web. Las fotos
  están en `public/images/`.
- **Boletín** (`lib/newsletter.ts`): funciona con Kit y necesita `KIT_API_KEY`.
- **Privacidad y aviso legal** (`lib/legal.ts`): describen solo lo que la web
  hace. Si cambia lo que se recoge, cambian en el mismo despliegue.
- **Estadísticas** (`lib/stats/`, panel en `/estadisticas`): contadores por día en
  Redis, sin cookies ni datos de cada visita. Se activan con `KV_REST_API_URL`,
  `KV_REST_API_TOKEN` y `STATS_PASSWORD`.
- **Arquitectura SEO**: metadata por página, `sitemap.ts`/`robots.ts`,
  `generateStaticParams` para hubs de país, JSON-LD (Organization,
  BreadcrumbList) y URLs de filtros con `canonical` hacia la versión limpia.
- **Datos de becas**: cada entrada de `lib/data/seed/` sale de una fuente
  oficial y lleva su fecha de verificación.

## Estructura

```
app/                  Rutas (App Router)
components/           Componentes de UI compartidos
lib/types.ts          Modelo de datos
lib/lifecycle.ts       Motor de ciclo de vida de oportunidades
lib/search.ts          Filtros y buscador
lib/data/              Contenido del sitio (en `seed/`) y sus lectores
```
