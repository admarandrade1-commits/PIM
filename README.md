# PIM Smartcommerce

Product Information Management system — catálogo de productos multiproveedor con precios, stock, traducciones y gestión de medios.

## Para levantar el proyecto

npm install
npm run dev


## Acceso en red local

```
http://192.168.1.180:8080   # Frontend (Vite)
http://192.168.1.180:3001   # API Laravel (directo)
```

## Stack tecnológico

| Capa | Tecnología | Puerto |
|------|-----------|--------|
| Frontend | React 19 + TypeScript + Vite + shadcn-ui + Tailwind | 8080 |
| Backend | PHP 8.2 + Laravel 10 (Docker) | 3001 |
| Base de datos | PostgreSQL 16 (Docker) | 5432 |

## Levantar el proyecto

## Estructura del proyecto

```
PIMcommerce/
├── src/                          # Frontend React
│   ├── api/                      # Capa HTTP (client.ts, products.ts)
│   ├── components/
│   │   ├── ui/                   # shadcn-ui base components
│   │   ├── layout/               # AppSidebar, MainLayout
│   │   ├── catalog/              # Tabla de productos, filtros
│   │   ├── product/              # Detalle de producto (tabs)
│   │   └── importer/             # Stepper de importación CSV
│   ├── hooks/
│   │   └── useProducts.ts        # React Query hooks
│   ├── pages/                    # CatalogPage, ProductDetailPage, ImporterPage, ...
│   └── types/
│       └── product.ts            # Tipos canónicos (Shape real de la API)
├── test.csv                      # CSV de prueba (25 productos Ingram/TechData)
└── docker-compose.yml            # PostgreSQL + Laravel API
```

**Precio activo** = `supplier_offers WHERE is_winner = TRUE`

**pricing_mode**:
- `auto` — worker selecciona automáticamente el mejor proveedor (is_winner)
- `manual` — el admin elige el winner explícitamente

## Páginas de la aplicación

| Página | Estado | Descripción |
|--------|--------|-------------|
| CatalogPage | API real | Tabla de productos con filtros y búsqueda |
| ProductDetailPage | API real | Detalle completo con edición, imágenes, precios |
| ImporterPage | En conexión | Importador CSV con stepper (upload→preview→mapeo→import) |
| ZombiProductsPage | Mock | Productos sin movimiento |
| AttributeNormalizationPage | Mock | Normalización de atributos |
| BundlesPage | Mock | Gestión de packs |
| ChannelRulesPage | Mock | Reglas por canal de venta |
| SettingsPage | - | Configuración |
