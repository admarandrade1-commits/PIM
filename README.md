# PIM Smartcommerce

Product Information Management system — catálogo de productos multiproveedor con precios, stock, traducciones y gestión de medios.

## Stack tecnológico

| Capa | Tecnología | Puerto |
|------|-----------|--------|
| Frontend | React 19 + TypeScript + Vite + shadcn-ui + Tailwind | 8080 |
| Backend | PHP 8.2 + Laravel 10 (Docker) | 3001 |
| Base de datos | PostgreSQL 16 (Docker) | 5432 |

## Levantar el proyecto

### Primera vez (un solo comando)
```bash
make up    # Instala deps, levanta DB + API, arranca frontend
```

### Desarrollo diario
```bash
make dev   # Arranca frontend (Vite :8080) + backend (Laravel :3001)
```

### Otros comandos
```bash
make help       # Lista todos los comandos disponibles
make reset      # Elimina volumen y reinicia BD con seed fresco
make logs       # Logs de todos los servicios
make logs-api   # Logs solo de la API
make test       # Ejecuta tests
make lint       # Ejecuta ESLint
make docs       # Regenera docs de la API (Scribe)
make clean      # Limpia dist, node_modules y contenedores
```

### Hot-swap de archivos PHP (sin rebuild)
```bash
docker cp server/app/Http/Controllers/Api/ProductController.php \
  pimcommerce-api-1:/app/app/Http/Controllers/Api/ProductController.php
```
Rebuild completo solo necesario cuando cambia `Dockerfile` o `composer.json`.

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
├── server/                       # Backend Laravel 10
│   ├── app/
│   │   ├── Http/
│   │   │   ├── Controllers/Api/  # ProductController, ImportController, ...
│   │   │   └── Resources/
│   │   │       └── ProductResource.php  # Mapper DB → Frontend (CRÍTICO)
│   │   └── Models/               # Product, Variant, SupplierOffer, ...
│   ├── db/
│   │   ├── init.sql              # Schema v2 (13 tablas)
│   │   └── seed.sql              # 20 productos seed
│   └── routes/api.php            # Todas las rutas API
├── uploads/                      # Imágenes subidas (volumen Docker persistente)
├── test.csv                      # CSV de prueba (25 productos Ingram/TechData)
└── docker-compose.yml            # PostgreSQL + Laravel API
```

## API Endpoints

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/products` | Lista con filtros: `search`, `brand`, `category`, `supplier`, `status` |
| GET | `/api/products/{id}` | Detalle completo (traducciones, variantes, media, precios) |
| PUT | `/api/products/{id}` | Actualizar: `status`, `pricing_mode`, `attributes`, `descriptions`, `winner_supplier_name` |
| POST | `/api/products/{id}/media` | Upload imágenes (`images[]`, max 10, 5MB c/u, jpeg/png/webp) |
| GET | `/api/brands` | Lista de marcas |
| GET | `/api/categories` | Árbol de categorías |
| GET | `/api/suppliers` | Lista de proveedores |
| GET | `/api/attribute-definitions` | Definiciones de atributos (multiidioma) |
| POST | `/api/imports/products/upload` | Sube CSV → devuelve `{filename, original, size}` |
| POST | `/api/imports/products` | Importa CSV con mappings → devuelve `{imported, updated, errors[], skipped}` |

## API Docs

Para ver los docs:
```
http://172.22.0.1:3001/docs
```

Para regenerar los docs:
```
docker compose exec api php artisan scribe:generate
```

## Base de datos — Schema v2 (13 tablas)

```
brands                  → marcas de productos
products                → modelo base (sku, brand_id, attributes JSONB, pricing_mode, status)
product_translations    → nombre/descripción multiidioma (es/en/fr) — PK compuesta
variants                → SKU vendible (barcode/EAN, options JSONB, weight_grams)
variant_translations    → traducciones de variante — PK compuesta
categories              → árbol de categorías (ltree)
category_translations   → nombre de categoría multiidioma — PK compuesta
product_categories      → pivot productos↔categorías (is_primary)
suppliers               → proveedores (Ingram, TechData, VIP...)
supplier_offers         → FUENTE DE VERDAD del precio (cost, price, stock, is_winner)
attribute_definitions   → catálogo de atributos con opciones multiidioma
media                   → archivos multimedia
product_media           → pivot productos↔media (is_cover, sort_order)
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

## Variables de entorno (Docker)

```env
DB_CONNECTION=pgsql
DB_HOST=postgres
DB_DATABASE=pimcommerce
DB_USERNAME=pim
DB_PASSWORD=pim_dev_2024
```

## Acceso en red local

```
http://192.168.1.180:8080   # Frontend (Vite)
http://192.168.1.180:3001   # API Laravel (directo)
```
