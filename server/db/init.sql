CREATE TYPE product_estado AS ENUM ('activo', 'inactivo', 'borrador', 'descatalogado');

CREATE TABLE products (
  id          SERIAL PRIMARY KEY,
  sku         VARCHAR(64) NOT NULL UNIQUE,
  nombre      VARCHAR(512) NOT NULL,
  proveedor   VARCHAR(64) NOT NULL,
  coste       NUMERIC(12,2) NOT NULL DEFAULT 0,
  pvp         NUMERIC(12,2) NOT NULL DEFAULT 0,
  stock       INTEGER NOT NULL DEFAULT 0,
  content     JSONB NOT NULL DEFAULT '{}',
  estado      product_estado NOT NULL DEFAULT 'activo',
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE product_translations (
  id          SERIAL PRIMARY KEY,
  product_id  INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  locale      VARCHAR(5) NOT NULL,
  name        VARCHAR(512) NOT NULL,
  descripcion TEXT NOT NULL DEFAULT '',
  slug        VARCHAR(512),
  UNIQUE(product_id, locale)
);

CREATE TABLE attribute_definitions (
  code             VARCHAR(128) PRIMARY KEY,
  type             VARCHAR(32) NOT NULL CHECK (type IN ('text', 'number', 'boolean', 'enum', 'json')),
  is_required      BOOLEAN NOT NULL DEFAULT false,
  validation_rules JSONB NOT NULL DEFAULT '{}'
);

CREATE INDEX idx_products_sku ON products(sku);
CREATE INDEX idx_products_estado ON products(estado);
CREATE INDEX idx_products_content_brand ON products USING GIN ((content -> 'brand'));
CREATE INDEX idx_translations_product ON product_translations(product_id);
