# PIM Smartcommerce

Product Information Management — catálogo de productos multiproveedor con precios, stock, traducciones y gestión de medios.

## Requisitos

- Node.js 18+ o Bun
- Backend corriendo en `http://localhost:3001`

## Instalación y desarrollo

```bash
bun install
bun run dev      # http://localhost:8080
```

```bash
npm run build    # Build de producción
npm test         # Vitest
```

## Acceso en red local

```
http://192.168.1.180:8080   # Frontend (Vite)
http://192.168.1.180:3001   # API (directo)
```

## Stack

| Capa | Tecnología |
|------|-----------|
| Framework | React 19 + TypeScript 5.9 |
| Build | Vite 7 + `@vitejs/plugin-react-swc` |
| Estilos | Tailwind CSS v4 (sin `tailwind.config.js`) |
| UI | shadcn/ui (Radix UI + `class-variance-authority`) |
| Data fetching | TanStack Query v5 |
| Routing | React Router DOM v7 |
| Formularios | React Hook Form v7 + Zod v4 |
| Toasts | Sonner v2 |
| Testing | Vitest v4 + Testing Library |

## Arquitectura: Feature-Based

Código organizado por dominio, no por tipo. Cada feature es autónoma (página + componentes + hooks + servicios propios). Solo lo genuinamente compartido va en `shared/`.

## Estructura

```
src/
├── App.tsx
├── main.tsx
├── features/               # Feature-based: cada dominio es autónomo
│   ├── catalog/            # Catálogo de productos
│   ├── product-detail/     # Detalle de producto
│   ├── importer/           # Importador CSV
│   ├── zombie-products/
│   ├── attribute-normalization/
│   ├── bundles/
│   ├── channel-rules/
│   └── settings/
├── shared/                 # Componentes y lógica reutilizable
│   ├── api/
│   ├── components/
│   │   ├── ui/             # shadcn/ui
│   │   └── layout/
│   ├── hooks/
│   ├── services/
│   ├── types/
│   └── utils/
└── pages/                  # Solo layout y rutas (Index, NotFound)
```

### Estructura mínima de un feature

```
features/mi-feature/
├── index.ts              # export { default } from './MiFeaturePage'
├── MiFeaturePage.tsx     # Página principal
├── components/           # (opcional) Componentes del feature
├── hooks/                # (opcional) Custom hooks
├── services/             # (opcional) Lógica de API
└── types/                # (opcional) TypeScript types
```

## Rutas

| Ruta | Feature |
|------|---------|
| `/` | Redirect a `/catalog` |
| `/catalog` | `features/catalog` |
| `/productos/:id` | `features/product-detail` |
| `/importador` | `features/importer` |
| `/inteligencia/zombis` | `features/zombie-products` |
| `/contenidos/normalizacion` | `features/attribute-normalization` |
| `/contenidos/bundles` | `features/bundles` |
| `/canales/reglas` | `features/channel-rules` |
| `/configuracion` | `features/settings` |

## Proxy (vite.config.ts)

- `/api/*` → `http://localhost:3001`
- `/uploads/*` → `http://localhost:3001`

## Convenciones

- Path alias `@/` → `src/`
- UI: `@/shared/components/ui/`
- Layout: `@/shared/components/layout/`
- `cn()`: `@/shared/utils/utils`
- Toasts: `import { toast } from 'sonner'`
- shadcn: `npx shadcn add <component>` genera en `@/shared/components/ui/`
- Tailwind v4: customizaciones en CSS con `@theme`, sin `tailwind.config.js`
- TypeScript check: `bunx --bun tsc --noEmit`
