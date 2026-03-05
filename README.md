# PIM Smartcommerce

Product Information Management system — catálogo de productos multiproveedor con precios, stock, traducciones y gestión de medios.

## Para levantar el proyecto

bun install
bun run dev


## Acceso en red local

```
http://192.168.1.180:8080   # Frontend (Vite)
http://192.168.1.180:3001   # API Laravel (directo)
```

## PIM-front — Contexto del agente

## Stack tecnológico

- **Framework**: React 19 + TypeScript 5.9
- **Build tool**: Vite 7 (`@vitejs/plugin-react-swc`)
- **Estilos**: Tailwind CSS v4 (plugin `@tailwindcss/vite`, sin `tailwind.config.js`)
- **Componentes UI**: shadcn/ui (Radix UI primitives + `class-variance-authority`)
- **Data fetching**: TanStack Query v5 (`@tanstack/react-query`)
- **Routing**: React Router DOM v7
- **Formularios**: React Hook Form v7 + Zod v4
- **Toasts**: Sonner v2
- **Testing**: Vitest v4 + Testing Library

## Arquitectura: Feature-Based

El proyecto usa arquitectura feature-based. Código organizado por dominio, no por tipo.

## Estructura del proyecto

```
PIM-front/
├── vite.config.ts          # Proxy /api y /uploads → http://localhost:3001
├── components.json         # shadcn config — aliases apuntan a @/shared/...
├── index.html
└── src/
    ├── App.tsx             # QueryClientProvider + BrowserRouter + Routes (lazy)
    ├── main.tsx
    ├── features/
    │   └── catalog/                    # Feature principal (único 100% funcional)
    │       ├── index.ts                # Re-export default para lazy()
    │       ├── CatalogPage.tsx         # Página principal (~60 líneas)
    │       ├── components/
    │       │   ├── CatalogHeader.tsx
    │       │   ├── ProductTable.tsx    # Tabla — navega a /productos/:id al clicar fila
    │       │   ├── PagePagination.tsx
    │       │   ├── BulkActionsBar.tsx
    │       │   ├── EditablePrice.tsx
    │       │   ├── StockBar.tsx
    │       │   ├── SupplierBadge.tsx
    │       │   ├── ExportDialog.tsx
    │       │   ├── ChannelCard.tsx
    │       │   └── filter/
    │       │       ├── FilterPanel.tsx           # Orquestador (memo, props pre-computadas)
    │       │       ├── FilterPanelCollapsed.tsx
    │       │       ├── SearchFilter.tsx
    │       │       ├── MultiSelectFilter.tsx     # useMemo + useCallback, labelByValue Map
    │       │       ├── AvailabilityFilter.tsx
    │       │       ├── PillSelectFilter.tsx      # Single-select
    │       │       ├── PriceRangeFilter.tsx
    │       │       ├── IdentifierFilter.tsx
    │       │       └── index.ts
    │       ├── hooks/
    │       │   ├── useCatalogFilters.ts  # Estado filtros + handlers memoizados (useMemo/useCallback)
    │       │   └── useCatalogData.ts    # useProducts + brands/suppliers/categories + memoized options
    │       ├── services/
    │       │   └── products-action.ts   # getProductsAction, ProductsParams, ProductStatus
    │       └── types/
    │           └── filters.ts           # FilterState, FilterOption
    ├── shared/
    │   ├── api/
    │   │   └── client.ts               # pimApi (axios instance con VITE_API_URL)
    │   ├── components/
    │   │   ├── ui/                     # shadcn/ui — button, input, checkbox, switch…
    │   │   ├── layout/
    │   │   │   ├── MainLayout.tsx      # SidebarProvider + AppSidebar wrapper
    │   │   │   └── AppSidebar.tsx
    │   │   ├── NavLink.tsx
    │   │   ├── FilterPill.tsx          # Pill reutilizable (selected/unselected), React.memo
    │   │   ├── CollapsibleFilterSection.tsx  # Header colapsable con badge de count
    │   │   ├── product/                # Componentes de detalle de producto
    │   │   └── importer/               # Componentes del importador
    │   ├── hooks/
    │   │   ├── api/
    │   │   │   ├── useProducts.ts      # queryKey: ['products', params]
    │   │   │   ├── useBrands.ts        # queryKey: ['brands'], staleTime: 5min
    │   │   │   ├── useSuppliers.ts     # queryKey: ['suppliers'], staleTime: 5min
    │   │   │   └── useCategory.ts      # queryKey: ['categories'], staleTime: 5min
    │   │   ├── ui/use-toast.ts
    │   │   └── utils/use-mobile.tsx
    │   ├── services/
    │   │   ├── brands-action.ts
    │   │   ├── suppliers-action.ts
    │   │   └── category-actions.ts
    │   ├── types/
    │   │   ├── product.ts              # ProductData, GetProductsResponse, StockLevel, Status…
    │   │   ├── brands.ts
    │   │   ├── categories.ts
    │   │   └── suppliers.ts
    │   └── utils/
    │       └── utils.ts                # cn() helper
    └── pages/                          # Páginas no-catalog (aún sin feature folder propio)
        ├── Index.tsx                   # → /catalog redirect
        ├── ProductDetailPage.tsx
        ├── ImporterPage.tsx
        ├── SettingsPage.tsx
        ├── ZombiProductsPage.tsx
        ├── AttributeNormalizationPage.tsx
        ├── BundlesPage.tsx
        ├── ChannelRulesPage.tsx
        └── NotFound.tsx
```

## Rutas de la aplicación

| Ruta                          | Componente                  | Descripción                  |
|-------------------------------|-----------------------------|------------------------------|
| `/`                           | CatalogPage                 | Lista de productos           |
| `/productos/:id`              | ProductDetailPage           | Detalle de un producto       |
| `/importador`                 | ImporterPage                |                              |
| `/configuracion`              | SettingsPage                |                              |
| `/inteligencia/zombis`        | ZombiProductsPage           |                              |
| `/contenidos/normalizacion`   | AttributeNormalizationPage  |                              |
| `/contenidos/bundles`         | BundlesPage                 |                              |
| `/canales/reglas`             | ChannelRulesPage            |                              |

## Comunicación con el back

### Proxy (vite.config.ts)
- `/api/*` → `http://localhost:3001`
- `/uploads/*` → `http://localhost:3001`

### API layer

```typescript
// src/shared/api/client.ts — pimApi (axios, VITE_API_URL)

// src/features/catalog/services/products-action.ts
getProductsAction(params: ProductsParams)  // GET /products → GetProductsResponse

// src/shared/services/
getBrandsAction()      // GET /brands → Brand[]
getSuppliersAction()   // GET /suppliers → Supplier[]
getCategoryAction()    // GET /categories → Category[]
```

### Hooks TanStack Query

```typescript
// src/shared/hooks/api/
useProducts(params)    // queryKey: ['products', params], keepPreviousData
useGetBrands()         // queryKey: ['brands'], staleTime: 5min
useGetSuppliers()      // queryKey: ['suppliers'], staleTime: 5min
useGetCategories()     // queryKey: ['categories'], staleTime: 5min

// src/features/catalog/hooks/
useCatalogFilters()    // estado filtros + handlers memoizados con useCallback/useMemo
useCatalogData(filters, page)  // combina todos los hooks + memoiza FilterOption[]
```

## Tipo principal (`src/shared/types/product.ts`)

```typescript
interface ProductData {
  id: string; sku: string; ean: string; name: string;
  brand: string; category: string; thumbnail: string;
  mainSupplier: string; costPrice: number; salePrice: number;
  stock: number; stockLevel: StockLevel; isActive: boolean;
  status: Status; hasCompetitorLowerPrice: boolean;
  supplierPricing: SupplierPricing[]; specs: string[];
  descriptions: { es: { title: string; description: string } };
  pricingMode: PricingMode; media: Media[]; variants: Variant[];
}
enum StockLevel { High='high', Low='low', Medium='medium', None='none' }
enum Status { Draft='draft', Active='active', Inactive='inactive' }
```

## Flujo catálogo → detalle

1. `features/catalog/CatalogPage` usa `useCatalogFilters` + `useCatalogData`
2. `useCatalogFilters` devuelve estado memoizado de filtros y handlers
3. `FilterPanel` recibe valores pre-computados (selectedBrands, activeCount, etc.)
4. `ProductTable` navega a `/productos/:id` al clicar fila
5. `ProductDetailPage` (en pages/) usa hooks de shared/

## Convenciones

- Path alias `@/` → `src/`
- Imports de UI siempre desde `@/shared/components/ui/`
- Imports de layout desde `@/shared/components/layout/`
- `cn()` desde `@/shared/utils/utils`
- `toast.success/error/info()` mediante Sonner (`import { toast } from 'sonner'`)
- El `QueryClient` está configurado con `staleTime: 60s`, `retry: 1`, `refetchOnWindowFocus: false`
- Tailwind v4: no usar `tailwind.config.js`, las customizaciones van en CSS con `@theme`
- shadcn: `npx shadcn add <component>` genera en `@/shared/components/ui/` (configurado en components.json)
- `FilterState` = `Omit<ProductsParams, 'page' | 'per_page'>` (en features/catalog/types/filters.ts)

