# PIM-front — Contexto del agente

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

## Estructura del proyecto

```
PIM-front/
├── vite.config.ts          # Proxy /api y /uploads → http://localhost:3001
├── index.html
└── src/
    ├── App.tsx             # QueryClientProvider + BrowserRouter + Routes
    ├── main.tsx
    ├── api/
    │   ├── client.ts       # apiFetch() — wrapper sobre fetch con VITE_API_URL
    │   └── products.ts     # fetchProducts, fetchProduct, updateProduct, uploadProductMedia, getProductPriceHistory
    ├── hooks/
    │   └── useProducts.ts  # useProducts, useProduct, useUpdateProduct, useUploadMedia, usePriceHistory
    ├── pages/
    │   ├── Index.tsx               # → CatalogPage (entrada principal)
    │   ├── CatalogPage.tsx         # Lista de productos con filtros y tabla
    │   ├── ProductDetailPage.tsx   # Detalle de producto (/productos/:id)
    │   ├── ImporterPage.tsx
    │   ├── SettingsPage.tsx
    │   ├── ZombiProductsPage.tsx
    │   ├── AttributeNormalizationPage.tsx
    │   ├── BundlesPage.tsx
    │   ├── ChannelRulesPage.tsx
    │   └── NotFound.tsx
    ├── components/
    │   ├── ui/             # shadcn/ui — button, input, checkbox, switch, toast, sonner…
    │   ├── layout/
    │   │   └── MainLayout.tsx
    │   ├── catalog/
    │   │   ├── ProductTable.tsx     # Tabla con navegación a /productos/:id al clicar fila
    │   │   ├── FilterPanel.tsx
    │   │   ├── BulkActionsBar.tsx
    │   │   ├── ExportDialog.tsx
    │   │   ├── EditablePrice.tsx
    │   │   ├── StockBar.tsx
    │   │   └── SupplierBadge.tsx
    │   └── product/
    │       ├── ProductHeader.tsx
    │       ├── ProductIdentity.tsx
    │       ├── ProductContent.tsx
    │       ├── SupplierCompetition.tsx
    │       ├── PriceHistoryChart.tsx
    │       ├── RealMarginCalculator.tsx
    │       └── MultiWarehouseStock.tsx
    ├── types/
    │   └── product.ts      # Product, SupplierPricing, ProductMedia, StockLevel
    └── lib/
        └── utils.ts        # cn() helper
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

### API layer (`src/api/`)

```typescript
// client.ts — usa VITE_API_URL o '/api' por defecto
apiFetch<T>(path, options?)

// products.ts
fetchProducts()                     // GET /api/products → Product[]
fetchProduct(id)                    // GET /api/products/:id → Product
updateProduct(id, updates)          // PUT /api/products/:id → Product
uploadProductMedia(id, files)       // POST /api/products/:id/media (multipart)
getProductPriceHistory(id)          // GET /api/products/:id/price-history
```

### Hooks TanStack Query (`src/hooks/useProducts.ts`)

```typescript
useProducts()                       // queryKey: ['products']
useProduct(id)                      // queryKey: ['products', id]
useUpdateProduct()                  // mutation → invalida ['products'] y ['products', id]
useUploadMedia()                    // mutation → invalida ['products', id]
usePriceHistory(id)                 // queryKey: ['priceHistory', id], staleTime: 5min
```

## Tipo Product (`src/types/product.ts`)

```typescript
interface Product {
  id: string;
  sku: string;
  ean: string;
  name: string;
  brand: string;
  category: string;
  thumbnail: string | null;
  mainSupplier: string;
  costPrice: number;
  salePrice: number;
  stock: number;
  stockLevel: 'high' | 'medium' | 'low' | 'none';
  isActive: boolean;
  hasCompetitorLowerPrice: boolean;
  weight: number;
  supplierPricing: SupplierPricing[];
  specs: Record<string, string>;
  descriptions: {
    es: { title: string; description: string };
    en: { title: string; description: string };
    fr: { title: string; description: string };
  };
  pricingMode: 'auto' | 'manual';
  media: ProductMedia[];
}
```

## Flujo de navegación catálogo → detalle

1. `CatalogPage` renderiza `<ProductTable>` con la lista de productos
2. Al clicar una fila (no en checkbox/switch/button), `ProductTable` llama `navigate('/productos/' + product.id)`
3. `ProductDetailPage` lee `id` de `useParams()`, llama `useProduct(id)` para obtener el producto del back
4. El back responde con `ProductResource` (ver CLAUDE.md del back)

## Convenciones

- Path alias `@/` → `src/`
- Imports de componentes UI siempre desde `@/components/ui/`
- `toast.success/error/info()` mediante Sonner (`import { toast } from 'sonner'`)
- El `QueryClient` está configurado con `staleTime: 60s`, `retry: 1`, `refetchOnWindowFocus: false`
- Para actualizar en CatalogPage: se mapean campos del tipo `Product` a nombres de campo del back
  (p.ej. `costPrice` → `coste`, `salePrice` → `pvp`, `isActive` → `estado`)
- Tailwind v4: no usar `tailwind.config.js`, las customizaciones van en CSS con `@theme`

## Ejecución

```bash
cd PIM-front
npm run dev      # Puerto 8080, proxy a localhost:3001
npm run build    # Build de producción
npm test         # Vitest
```
