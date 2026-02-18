-- ============================================
-- SEED: attribute_definitions
-- ============================================
INSERT INTO attribute_definitions (code, type, is_required, validation_rules) VALUES
  ('ram_memory', 'text', true, '{"pattern": "^\\d+\\s?GB$"}'),
  ('storage_capacity', 'text', true, '{"pattern": "^\\d+\\s?(GB|TB)"}'),
  ('screen_size', 'text', false, '{"pattern": "^\\d+\\.?\\d*\""}'),
  ('battery_capacity', 'text', false, '{"pattern": "^\\d+\\s?m?Ah$"}'),
  ('weight_kg', 'number', false, '{"min": 0, "max": 50}'),
  ('color', 'text', false, '{}'),
  ('processor', 'text', false, '{}'),
  ('gpu', 'text', false, '{}');

-- ============================================
-- SEED: products (20 productos)
-- ============================================

-- 1: Samsung Galaxy S24 Ultra 256GB Negro
INSERT INTO products (id, sku, nombre, proveedor, coste, pvp, stock, estado, content) VALUES
(1, 'SM-S928B-256-BK', 'Samsung Galaxy S24 Ultra 256GB Negro', 'Ingram', 1089.00, 1399.00, 145, 'activo',
 '{"ean":"8806095373287","brand":"Samsung","category":"Smartphones","thumbnail":"/placeholder.svg","weight":0.23,"hasCompetitorLowerPrice":false,"lastSaleDate":"2026-02-09","lastVisitDate":"2026-02-10","warehouseStock":{"own":100,"crossdocking":45},"supplierPricing":[{"supplier":"Ingram","cost":1089,"stock":145,"deliveryDays":1,"reliability":{"onTimePercent":96,"incidentRate":2.1,"rating":4.5}},{"supplier":"TechData","cost":1095,"stock":89,"deliveryDays":2,"reliability":{"onTimePercent":91,"incidentRate":4.3,"rating":3.8}},{"supplier":"VIP","cost":1092,"stock":34,"deliveryDays":3,"reliability":{"onTimePercent":78,"incidentRate":8.5,"rating":3.0}}],"specs":{"RAM":"12GB","Almacenamiento":"256GB","Pantalla":"6.8\" Dynamic AMOLED","Procesador":"Snapdragon 8 Gen 3","Batería":"5000mAh"}}');

INSERT INTO product_translations (product_id, locale, name, descripcion, slug) VALUES
(1, 'es', 'Samsung Galaxy S24 Ultra', 'El smartphone más potente de Samsung con S Pen integrado y cámara de 200MP.', 'samsung-galaxy-s24-ultra'),
(1, 'en', 'Samsung Galaxy S24 Ultra', 'Samsung''s most powerful smartphone with integrated S Pen and 200MP camera.', 'samsung-galaxy-s24-ultra'),
(1, 'fr', 'Samsung Galaxy S24 Ultra', 'Le smartphone le plus puissant de Samsung avec S Pen intégré et caméra 200MP.', 'samsung-galaxy-s24-ultra');

-- 2: iPhone 15 Pro 256GB Titanio Natural
INSERT INTO products (id, sku, nombre, proveedor, coste, pvp, stock, estado, content) VALUES
(2, 'IPHONE15PRO-256-TI', 'iPhone 15 Pro 256GB Titanio Natural', 'TechData', 1149.00, 1319.00, 67, 'activo',
 '{"ean":"194253401834","brand":"Apple","category":"Smartphones","thumbnail":"/placeholder.svg","weight":0.19,"hasCompetitorLowerPrice":true,"lastSaleDate":"2026-02-08","lastVisitDate":"2026-02-10","warehouseStock":{"own":50,"crossdocking":17},"supplierPricing":[{"supplier":"Ingram","cost":1145,"stock":45,"deliveryDays":2,"reliability":{"onTimePercent":96,"incidentRate":2.1,"rating":4.5}},{"supplier":"TechData","cost":1149,"stock":67,"deliveryDays":1,"reliability":{"onTimePercent":91,"incidentRate":4.3,"rating":3.8}},{"supplier":"VIP","cost":1142,"stock":12,"deliveryDays":4,"reliability":{"onTimePercent":78,"incidentRate":8.5,"rating":3.0}}],"specs":{"RAM":"8GB","Almacenamiento":"256GB","Pantalla":"6.1\" Super Retina XDR","Procesador":"A17 Pro","Batería":"3274mAh"}}');

INSERT INTO product_translations (product_id, locale, name, descripcion, slug) VALUES
(2, 'es', 'iPhone 15 Pro', 'Diseño de titanio, chip A17 Pro y el sistema de cámaras más avanzado de iPhone.', 'iphone-15-pro'),
(2, 'en', 'iPhone 15 Pro', 'Titanium design, A17 Pro chip and iPhone''s most advanced camera system.', 'iphone-15-pro'),
(2, 'fr', 'iPhone 15 Pro', 'Design en titane, puce A17 Pro et le système de caméras le plus avancé d''iPhone.', 'iphone-15-pro');

-- 3: Lenovo ThinkPad X1 Carbon Gen 11
INSERT INTO products (id, sku, nombre, proveedor, coste, pvp, stock, estado, content) VALUES
(3, 'LNV-TP-X1C-G11', 'Lenovo ThinkPad X1 Carbon Gen 11', 'Ingram', 1589.00, 1899.00, 23, 'activo',
 '{"ean":"196802389544","brand":"Lenovo","category":"Laptops","thumbnail":"/placeholder.svg","weight":1.12,"hasCompetitorLowerPrice":false,"lastSaleDate":"2026-02-05","lastVisitDate":"2026-02-09","warehouseStock":{"own":15,"crossdocking":8},"supplierPricing":[{"supplier":"Ingram","cost":1589,"stock":23,"deliveryDays":2,"reliability":{"onTimePercent":96,"incidentRate":2.1,"rating":4.5}},{"supplier":"TechData","cost":1599,"stock":15,"deliveryDays":3,"reliability":{"onTimePercent":91,"incidentRate":4.3,"rating":3.8}},{"supplier":"VIP","cost":1595,"stock":8,"deliveryDays":5,"reliability":{"onTimePercent":78,"incidentRate":8.5,"rating":3.0}}],"specs":{"RAM":"16GB","Almacenamiento":"512GB SSD","Pantalla":"14\" 2.8K OLED","Procesador":"Intel Core i7-1365U","Batería":"57Wh"}}');

INSERT INTO product_translations (product_id, locale, name, descripcion, slug) VALUES
(3, 'es', 'ThinkPad X1 Carbon Gen 11', 'Ultrabook empresarial premium con pantalla OLED y hasta 15 horas de batería.', 'thinkpad-x1-carbon-gen-11'),
(3, 'en', 'ThinkPad X1 Carbon Gen 11', 'Premium business ultrabook with OLED display and up to 15 hours battery.', 'thinkpad-x1-carbon-gen-11'),
(3, 'fr', 'ThinkPad X1 Carbon Gen 11', 'Ultrabook professionnel premium avec écran OLED et jusqu''à 15h d''autonomie.', 'thinkpad-x1-carbon-gen-11');

-- 4: iPad Pro 12.9" M2 256GB WiFi
INSERT INTO products (id, sku, nombre, proveedor, coste, pvp, stock, estado, content) VALUES
(4, 'IPAD-PRO-12-M2-256', 'iPad Pro 12.9" M2 256GB WiFi', 'VIP', 1199.00, 1449.00, 8, 'activo',
 '{"ean":"194253265511","brand":"Apple","category":"Tablets","thumbnail":"/placeholder.svg","weight":0.68,"hasCompetitorLowerPrice":true,"lastSaleDate":"2026-01-20","lastVisitDate":"2026-02-07","warehouseStock":{"own":3,"crossdocking":5},"supplierPricing":[{"supplier":"Ingram","cost":1195,"stock":12,"deliveryDays":2,"reliability":{"onTimePercent":96,"incidentRate":2.1,"rating":4.5}},{"supplier":"TechData","cost":1205,"stock":5,"deliveryDays":3,"reliability":{"onTimePercent":91,"incidentRate":4.3,"rating":3.8}},{"supplier":"VIP","cost":1199,"stock":8,"deliveryDays":1,"reliability":{"onTimePercent":78,"incidentRate":8.5,"rating":3.0}}],"specs":{"RAM":"8GB","Almacenamiento":"256GB","Pantalla":"12.9\" Liquid Retina XDR","Procesador":"Apple M2","Batería":"40.88Wh"}}');

INSERT INTO product_translations (product_id, locale, name, descripcion, slug) VALUES
(4, 'es', 'iPad Pro 12.9" M2', 'La tablet más potente de Apple con chip M2 y pantalla Liquid Retina XDR.', 'ipad-pro-129-m2'),
(4, 'en', 'iPad Pro 12.9" M2', 'Apple''s most powerful tablet with M2 chip and Liquid Retina XDR display.', 'ipad-pro-129-m2'),
(4, 'fr', 'iPad Pro 12.9" M2', 'La tablette la plus puissante d''Apple avec puce M2 et écran Liquid Retina XDR.', 'ipad-pro-129-m2');

-- 5: Samsung Galaxy Tab S9 Ultra 256GB
INSERT INTO products (id, sku, nombre, proveedor, coste, pvp, stock, estado, content) VALUES
(5, 'SM-TAB-S9U-256', 'Samsung Galaxy Tab S9 Ultra 256GB', 'TechData', 1099.00, 1299.00, 34, 'activo',
 '{"ean":"8806095073149","brand":"Samsung","category":"Tablets","thumbnail":"/placeholder.svg","weight":0.73,"hasCompetitorLowerPrice":false,"lastSaleDate":"2026-02-03","lastVisitDate":"2026-02-10","warehouseStock":{"own":20,"crossdocking":14},"supplierPricing":[{"supplier":"Ingram","cost":1105,"stock":22,"deliveryDays":2,"reliability":{"onTimePercent":96,"incidentRate":2.1,"rating":4.5}},{"supplier":"TechData","cost":1099,"stock":34,"deliveryDays":1,"reliability":{"onTimePercent":91,"incidentRate":4.3,"rating":3.8}},{"supplier":"VIP","cost":1110,"stock":15,"deliveryDays":3,"reliability":{"onTimePercent":78,"incidentRate":8.5,"rating":3.0}}],"specs":{"RAM":"12GB","Almacenamiento":"256GB","Pantalla":"14.6\" Dynamic AMOLED 2X","Procesador":"Snapdragon 8 Gen 2","Batería":"11200mAh"}}');

INSERT INTO product_translations (product_id, locale, name, descripcion, slug) VALUES
(5, 'es', 'Galaxy Tab S9 Ultra', 'Tablet Android premium con pantalla gigante de 14.6" y S Pen incluido.', 'galaxy-tab-s9-ultra'),
(5, 'en', 'Galaxy Tab S9 Ultra', 'Premium Android tablet with giant 14.6" display and S Pen included.', 'galaxy-tab-s9-ultra'),
(5, 'fr', 'Galaxy Tab S9 Ultra', 'Tablette Android premium avec écran géant de 14.6" et S Pen inclus.', 'galaxy-tab-s9-ultra');

-- 6: HP Spectre x360 14" 2-en-1
INSERT INTO products (id, sku, nombre, proveedor, coste, pvp, stock, estado, content) VALUES
(6, 'HP-SPECTRE-X360-14', 'HP Spectre x360 14" 2-en-1', 'Ingram', 1349.00, 1599.00, 0, 'inactivo',
 '{"ean":"196548723844","brand":"HP","category":"Laptops","thumbnail":"/placeholder.svg","weight":1.36,"hasCompetitorLowerPrice":false,"lastSaleDate":"2025-06-15","lastVisitDate":"2025-07-01","warehouseStock":{"own":0,"crossdocking":0},"supplierPricing":[{"supplier":"Ingram","cost":1349,"stock":0,"deliveryDays":7,"reliability":{"onTimePercent":96,"incidentRate":2.1,"rating":4.5}},{"supplier":"TechData","cost":1355,"stock":0,"deliveryDays":10,"reliability":{"onTimePercent":91,"incidentRate":4.3,"rating":3.8}},{"supplier":"VIP","cost":1360,"stock":0,"deliveryDays":14,"reliability":{"onTimePercent":78,"incidentRate":8.5,"rating":3.0}}],"specs":{"RAM":"16GB","Almacenamiento":"1TB SSD","Pantalla":"13.5\" 3K2K OLED","Procesador":"Intel Core i7-1355U","Batería":"66Wh"}}');

INSERT INTO product_translations (product_id, locale, name, descripcion, slug) VALUES
(6, 'es', 'HP Spectre x360 14"', 'Convertible premium con diseño joya y pantalla OLED táctil.', 'hp-spectre-x360-14'),
(6, 'en', 'HP Spectre x360 14"', 'Premium convertible with gem-cut design and OLED touchscreen.', 'hp-spectre-x360-14'),
(6, 'fr', 'HP Spectre x360 14"', 'Convertible premium au design bijou et écran tactile OLED.', 'hp-spectre-x360-14');

-- 7: Google Pixel 8 Pro 256GB Obsidiana
INSERT INTO products (id, sku, nombre, proveedor, coste, pvp, stock, estado, content) VALUES
(7, 'PIXEL-8-PRO-256', 'Google Pixel 8 Pro 256GB Obsidiana', 'VIP', 899.00, 1099.00, 56, 'activo',
 '{"ean":"840244702014","brand":"Google","category":"Smartphones","thumbnail":"/placeholder.svg","weight":0.21,"hasCompetitorLowerPrice":false,"lastSaleDate":"2026-02-09","lastVisitDate":"2026-02-10","warehouseStock":{"own":40,"crossdocking":16},"supplierPricing":[{"supplier":"Ingram","cost":905,"stock":33,"deliveryDays":2,"reliability":{"onTimePercent":96,"incidentRate":2.1,"rating":4.5}},{"supplier":"TechData","cost":910,"stock":28,"deliveryDays":2,"reliability":{"onTimePercent":91,"incidentRate":4.3,"rating":3.8}},{"supplier":"VIP","cost":899,"stock":56,"deliveryDays":1,"reliability":{"onTimePercent":78,"incidentRate":8.5,"rating":3.0}}],"specs":{"RAM":"12GB","Almacenamiento":"256GB","Pantalla":"6.7\" LTPO OLED","Procesador":"Google Tensor G3","Batería":"5050mAh"}}');

INSERT INTO product_translations (product_id, locale, name, descripcion, slug) VALUES
(7, 'es', 'Google Pixel 8 Pro', 'El mejor teléfono de Google con IA avanzada y 7 años de actualizaciones.', 'google-pixel-8-pro'),
(7, 'en', 'Google Pixel 8 Pro', 'Google''s best phone with advanced AI and 7 years of updates.', 'google-pixel-8-pro'),
(7, 'fr', 'Google Pixel 8 Pro', 'Le meilleur téléphone de Google avec IA avancée et 7 ans de mises à jour.', 'google-pixel-8-pro');

-- 8: Dell XPS 15 9530 i7 RTX 4060
INSERT INTO products (id, sku, nombre, proveedor, coste, pvp, stock, estado, content) VALUES
(8, 'DELL-XPS-15-9530', 'Dell XPS 15 9530 i7 RTX 4060', 'TechData', 1799.00, 2199.00, 12, 'activo',
 '{"ean":"884116446729","brand":"Dell","category":"Laptops","thumbnail":"/placeholder.svg","weight":1.86,"hasCompetitorLowerPrice":true,"lastSaleDate":"2026-02-01","lastVisitDate":"2026-02-10","warehouseStock":{"own":8,"crossdocking":4},"supplierPricing":[{"supplier":"Ingram","cost":1785,"stock":8,"deliveryDays":3,"reliability":{"onTimePercent":96,"incidentRate":2.1,"rating":4.5}},{"supplier":"TechData","cost":1799,"stock":12,"deliveryDays":2,"reliability":{"onTimePercent":91,"incidentRate":4.3,"rating":3.8}},{"supplier":"VIP","cost":1810,"stock":5,"deliveryDays":4,"reliability":{"onTimePercent":78,"incidentRate":8.5,"rating":3.0}}],"specs":{"RAM":"32GB","Almacenamiento":"1TB SSD","Pantalla":"15.6\" 3.5K OLED","Procesador":"Intel Core i7-13700H","GPU":"NVIDIA RTX 4060"}}');

INSERT INTO product_translations (product_id, locale, name, descripcion, slug) VALUES
(8, 'es', 'Dell XPS 15 9530', 'Laptop creator premium con gráfica dedicada RTX 4060 y pantalla OLED.', 'dell-xps-15-9530'),
(8, 'en', 'Dell XPS 15 9530', 'Premium creator laptop with dedicated RTX 4060 graphics and OLED display.', 'dell-xps-15-9530'),
(8, 'fr', 'Dell XPS 15 9530', 'Laptop creator premium avec GPU RTX 4060 et écran OLED.', 'dell-xps-15-9530');

-- 9: Xiaomi 14 Pro 512GB Negro
INSERT INTO products (id, sku, nombre, proveedor, coste, pvp, stock, estado, content) VALUES
(9, 'XIAOMI-14-PRO-512', 'Xiaomi 14 Pro 512GB Negro', 'Ingram', 799.00, 999.00, 89, 'activo',
 '{"ean":"6941812739013","brand":"Xiaomi","category":"Smartphones","thumbnail":"/placeholder.svg","weight":0.22,"hasCompetitorLowerPrice":false,"lastSaleDate":"2026-02-10","lastVisitDate":"2026-02-10","warehouseStock":{"own":60,"crossdocking":29},"supplierPricing":[{"supplier":"Ingram","cost":799,"stock":89,"deliveryDays":1,"reliability":{"onTimePercent":96,"incidentRate":2.1,"rating":4.5}},{"supplier":"TechData","cost":805,"stock":45,"deliveryDays":2,"reliability":{"onTimePercent":91,"incidentRate":4.3,"rating":3.8}},{"supplier":"VIP","cost":810,"stock":67,"deliveryDays":2,"reliability":{"onTimePercent":78,"incidentRate":8.5,"rating":3.0}}],"specs":{"RAM":"12GB","Almacenamiento":"512GB","Pantalla":"6.73\" LTPO AMOLED","Procesador":"Snapdragon 8 Gen 3","Batería":"4880mAh"}}');

INSERT INTO product_translations (product_id, locale, name, descripcion, slug) VALUES
(9, 'es', 'Xiaomi 14 Pro', 'Flagship con cámara Leica y carga ultrarrápida de 120W.', 'xiaomi-14-pro'),
(9, 'en', 'Xiaomi 14 Pro', 'Flagship with Leica camera and 120W ultra-fast charging.', 'xiaomi-14-pro'),
(9, 'fr', 'Xiaomi 14 Pro', 'Flagship avec caméra Leica et charge ultra-rapide 120W.', 'xiaomi-14-pro');

-- 10: ASUS ROG Flow Z13 Gaming Tablet
INSERT INTO products (id, sku, nombre, proveedor, coste, pvp, stock, estado, content) VALUES
(10, 'ASUS-ROG-FLOW-Z13', 'ASUS ROG Flow Z13 Gaming Tablet', 'VIP', 1499.00, 1849.00, 5, 'activo',
 '{"ean":"195553558549","brand":"ASUS","category":"Tablets","thumbnail":"/placeholder.svg","weight":1.18,"hasCompetitorLowerPrice":false,"lastSaleDate":"2026-01-15","lastVisitDate":"2026-02-05","warehouseStock":{"own":2,"crossdocking":3},"supplierPricing":[{"supplier":"Ingram","cost":1510,"stock":3,"deliveryDays":4,"reliability":{"onTimePercent":96,"incidentRate":2.1,"rating":4.5}},{"supplier":"TechData","cost":1505,"stock":4,"deliveryDays":3,"reliability":{"onTimePercent":91,"incidentRate":4.3,"rating":3.8}},{"supplier":"VIP","cost":1499,"stock":5,"deliveryDays":2,"reliability":{"onTimePercent":78,"incidentRate":8.5,"rating":3.0}}],"specs":{"RAM":"16GB","Almacenamiento":"512GB SSD","Pantalla":"13.4\" 4K 60Hz","Procesador":"Intel Core i9-13900H","GPU":"NVIDIA RTX 4060"}}');

INSERT INTO product_translations (product_id, locale, name, descripcion, slug) VALUES
(10, 'es', 'ASUS ROG Flow Z13', 'Tablet gaming 2-en-1 con potencia de portátil y GPU externa opcional.', 'asus-rog-flow-z13'),
(10, 'en', 'ASUS ROG Flow Z13', '2-in-1 gaming tablet with laptop power and optional external GPU.', 'asus-rog-flow-z13'),
(10, 'fr', 'ASUS ROG Flow Z13', 'Tablette gaming 2-en-1 avec puissance laptop et GPU externe optionnel.', 'asus-rog-flow-z13');

-- 11: OnePlus 12 256GB Verde Silky
INSERT INTO products (id, sku, nombre, proveedor, coste, pvp, stock, estado, content) VALUES
(11, 'ONEPLUS-12-256-GR', 'OnePlus 12 256GB Verde Silky', 'TechData', 749.00, 899.00, 42, 'activo',
 '{"ean":"6921815622178","brand":"OnePlus","category":"Smartphones","thumbnail":"/placeholder.svg","weight":0.22,"hasCompetitorLowerPrice":true,"lastSaleDate":"2026-02-07","lastVisitDate":"2026-02-09","warehouseStock":{"own":30,"crossdocking":12},"supplierPricing":[{"supplier":"Ingram","cost":745,"stock":28,"deliveryDays":2,"reliability":{"onTimePercent":96,"incidentRate":2.1,"rating":4.5}},{"supplier":"TechData","cost":749,"stock":42,"deliveryDays":1,"reliability":{"onTimePercent":91,"incidentRate":4.3,"rating":3.8}},{"supplier":"VIP","cost":755,"stock":35,"deliveryDays":2,"reliability":{"onTimePercent":78,"incidentRate":8.5,"rating":3.0}}],"specs":{"RAM":"12GB","Almacenamiento":"256GB","Pantalla":"6.82\" LTPO AMOLED","Procesador":"Snapdragon 8 Gen 3","Batería":"5400mAh"}}');

INSERT INTO product_translations (product_id, locale, name, descripcion, slug) VALUES
(11, 'es', 'OnePlus 12', 'Rendimiento flagship con carga de 100W y cámara Hasselblad.', 'oneplus-12'),
(11, 'en', 'OnePlus 12', 'Flagship performance with 100W charging and Hasselblad camera.', 'oneplus-12'),
(11, 'fr', 'OnePlus 12', 'Performance flagship avec charge 100W et caméra Hasselblad.', 'oneplus-12');

-- 12: MacBook Pro 14" M3 Pro 512GB
INSERT INTO products (id, sku, nombre, proveedor, coste, pvp, stock, estado, content) VALUES
(12, 'MACBOOK-PRO-14-M3', 'MacBook Pro 14" M3 Pro 512GB', 'Ingram', 1899.00, 2299.00, 19, 'activo',
 '{"ean":"194253943396","brand":"Apple","category":"Laptops","thumbnail":"/placeholder.svg","weight":1.55,"hasCompetitorLowerPrice":false,"lastSaleDate":"2026-02-06","lastVisitDate":"2026-02-10","warehouseStock":{"own":12,"crossdocking":7},"supplierPricing":[{"supplier":"Ingram","cost":1899,"stock":19,"deliveryDays":1,"reliability":{"onTimePercent":96,"incidentRate":2.1,"rating":4.5}},{"supplier":"TechData","cost":1915,"stock":12,"deliveryDays":2,"reliability":{"onTimePercent":91,"incidentRate":4.3,"rating":3.8}},{"supplier":"VIP","cost":1920,"stock":8,"deliveryDays":3,"reliability":{"onTimePercent":78,"incidentRate":8.5,"rating":3.0}}],"specs":{"RAM":"18GB","Almacenamiento":"512GB SSD","Pantalla":"14.2\" Liquid Retina XDR","Procesador":"Apple M3 Pro","Batería":"72.4Wh"}}');

INSERT INTO product_translations (product_id, locale, name, descripcion, slug) VALUES
(12, 'es', 'MacBook Pro 14" M3 Pro', 'Potencia pro con chip M3 Pro y hasta 17 horas de batería.', 'macbook-pro-14-m3-pro'),
(12, 'en', 'MacBook Pro 14" M3 Pro', 'Pro power with M3 Pro chip and up to 17 hours of battery.', 'macbook-pro-14-m3-pro'),
(12, 'fr', 'MacBook Pro 14" M3 Pro', 'Puissance pro avec puce M3 Pro et jusqu''à 17h d''autonomie.', 'macbook-pro-14-m3-pro');

-- 13: Samsung Galaxy Z Fold5 512GB
INSERT INTO products (id, sku, nombre, proveedor, coste, pvp, stock, estado, content) VALUES
(13, 'SM-FOLD5-512-BK', 'Samsung Galaxy Z Fold5 512GB', 'Ingram', 1599.00, 1899.00, 15, 'activo',
 '{"ean":"8806095193755","brand":"Samsung","category":"Smartphones","thumbnail":"/placeholder.svg","weight":0.25,"hasCompetitorLowerPrice":false,"lastSaleDate":"2026-01-28","lastVisitDate":"2026-02-08","warehouseStock":{"own":10,"crossdocking":5},"supplierPricing":[{"supplier":"Ingram","cost":1599,"stock":15,"deliveryDays":2,"reliability":{"onTimePercent":96,"incidentRate":2.1,"rating":4.5}},{"supplier":"TechData","cost":1610,"stock":8,"deliveryDays":3,"reliability":{"onTimePercent":91,"incidentRate":4.3,"rating":3.8}},{"supplier":"VIP","cost":1605,"stock":6,"deliveryDays":3,"reliability":{"onTimePercent":78,"incidentRate":8.5,"rating":3.0}}],"specs":{"RAM":"12GB","Almacenamiento":"512GB","Pantalla":"7.6\" Dynamic AMOLED 2X","Procesador":"Snapdragon 8 Gen 2","Batería":"4400mAh"}}');

INSERT INTO product_translations (product_id, locale, name, descripcion, slug) VALUES
(13, 'es', 'Galaxy Z Fold5', 'El plegable más avanzado con S Pen compatible y Flex Mode.', 'galaxy-z-fold5'),
(13, 'en', 'Galaxy Z Fold5', 'The most advanced foldable with S Pen support and Flex Mode.', 'galaxy-z-fold5'),
(13, 'fr', 'Galaxy Z Fold5', 'Le pliable le plus avancé avec S Pen compatible et Flex Mode.', 'galaxy-z-fold5');

-- 14: Microsoft Surface Pro 9 i7 16GB
INSERT INTO products (id, sku, nombre, proveedor, coste, pvp, stock, estado, content) VALUES
(14, 'SURFACE-PRO-9-I7', 'Microsoft Surface Pro 9 i7 16GB', 'TechData', 1449.00, 1749.00, 7, 'activo',
 '{"ean":"889842929768","brand":"Microsoft","category":"Tablets","thumbnail":"/placeholder.svg","weight":0.88,"hasCompetitorLowerPrice":true,"lastSaleDate":"2026-01-10","lastVisitDate":"2026-02-02","warehouseStock":{"own":4,"crossdocking":3},"supplierPricing":[{"supplier":"Ingram","cost":1439,"stock":5,"deliveryDays":3,"reliability":{"onTimePercent":96,"incidentRate":2.1,"rating":4.5}},{"supplier":"TechData","cost":1449,"stock":7,"deliveryDays":2,"reliability":{"onTimePercent":91,"incidentRate":4.3,"rating":3.8}},{"supplier":"VIP","cost":1455,"stock":3,"deliveryDays":4,"reliability":{"onTimePercent":78,"incidentRate":8.5,"rating":3.0}}],"specs":{"RAM":"16GB","Almacenamiento":"256GB SSD","Pantalla":"13\" PixelSense Flow","Procesador":"Intel Core i7-1265U","Batería":"47.7Wh"}}');

INSERT INTO product_translations (product_id, locale, name, descripcion, slug) VALUES
(14, 'es', 'Surface Pro 9', 'La tablet que reemplaza tu portátil con Windows 11 y 5G opcional.', 'surface-pro-9'),
(14, 'en', 'Surface Pro 9', 'The tablet that replaces your laptop with Windows 11 and optional 5G.', 'surface-pro-9'),
(14, 'fr', 'Surface Pro 9', 'La tablette qui remplace votre laptop avec Windows 11 et 5G optionnel.', 'surface-pro-9');

-- 15: Razer Blade 15 RTX 4080 i9
INSERT INTO products (id, sku, nombre, proveedor, coste, pvp, stock, estado, content) VALUES
(15, 'RAZER-BLADE-15-4080', 'Razer Blade 15 RTX 4080 i9', 'VIP', 2899.00, 3499.00, 3, 'activo',
 '{"ean":"810056140175","brand":"Razer","category":"Laptops","thumbnail":"/placeholder.svg","weight":2.01,"hasCompetitorLowerPrice":false,"lastSaleDate":"2025-12-20","lastVisitDate":"2026-01-15","warehouseStock":{"own":1,"crossdocking":2},"supplierPricing":[{"supplier":"Ingram","cost":2920,"stock":2,"deliveryDays":5,"reliability":{"onTimePercent":96,"incidentRate":2.1,"rating":4.5}},{"supplier":"TechData","cost":2910,"stock":2,"deliveryDays":4,"reliability":{"onTimePercent":91,"incidentRate":4.3,"rating":3.8}},{"supplier":"VIP","cost":2899,"stock":3,"deliveryDays":3,"reliability":{"onTimePercent":78,"incidentRate":8.5,"rating":3.0}}],"specs":{"RAM":"32GB","Almacenamiento":"1TB SSD","Pantalla":"15.6\" QHD 240Hz","Procesador":"Intel Core i9-13950HX","GPU":"NVIDIA RTX 4080"}}');

INSERT INTO product_translations (product_id, locale, name, descripcion, slug) VALUES
(15, 'es', 'Razer Blade 15', 'Gaming laptop premium con chasis de aluminio unibody y 240Hz.', 'razer-blade-15'),
(15, 'en', 'Razer Blade 15', 'Premium gaming laptop with unibody aluminum chassis and 240Hz.', 'razer-blade-15'),
(15, 'fr', 'Razer Blade 15', 'Laptop gaming premium avec châssis aluminium unibody et 240Hz.', 'razer-blade-15');

-- 16: Sony Xperia 1 V 256GB Negro
INSERT INTO products (id, sku, nombre, proveedor, coste, pvp, stock, estado, content) VALUES
(16, 'SONY-XPERIA-1-V', 'Sony Xperia 1 V 256GB Negro', 'Ingram', 1199.00, 1399.00, 11, 'activo',
 '{"ean":"4549292216936","brand":"Sony","category":"Smartphones","thumbnail":"/placeholder.svg","weight":0.19,"hasCompetitorLowerPrice":false,"lastSaleDate":"2025-08-10","lastVisitDate":"2025-09-01","warehouseStock":{"own":6,"crossdocking":5},"supplierPricing":[{"supplier":"Ingram","cost":1199,"stock":11,"deliveryDays":2,"reliability":{"onTimePercent":96,"incidentRate":2.1,"rating":4.5}},{"supplier":"TechData","cost":1210,"stock":6,"deliveryDays":3,"reliability":{"onTimePercent":91,"incidentRate":4.3,"rating":3.8}},{"supplier":"VIP","cost":1205,"stock":4,"deliveryDays":4,"reliability":{"onTimePercent":78,"incidentRate":8.5,"rating":3.0}}],"specs":{"RAM":"12GB","Almacenamiento":"256GB","Pantalla":"6.5\" 4K OLED 120Hz","Procesador":"Snapdragon 8 Gen 2","Batería":"5000mAh"}}');

INSERT INTO product_translations (product_id, locale, name, descripcion, slug) VALUES
(16, 'es', 'Sony Xperia 1 V', 'El smartphone para creadores con pantalla 4K y tecnología Alpha.', 'sony-xperia-1-v'),
(16, 'en', 'Sony Xperia 1 V', 'The smartphone for creators with 4K display and Alpha technology.', 'sony-xperia-1-v'),
(16, 'fr', 'Sony Xperia 1 V', 'Le smartphone pour créateurs avec écran 4K et technologie Alpha.', 'sony-xperia-1-v');

-- 17: Huawei MatePad Pro 13.2" 256GB
INSERT INTO products (id, sku, nombre, proveedor, coste, pvp, stock, estado, content) VALUES
(17, 'HUAWEI-MATEPAD-PRO', 'Huawei MatePad Pro 13.2" 256GB', 'TechData', 899.00, 1099.00, 28, 'activo',
 '{"ean":"6942103118739","brand":"Huawei","category":"Tablets","thumbnail":"/placeholder.svg","weight":0.58,"hasCompetitorLowerPrice":false,"lastSaleDate":"2025-07-20","lastVisitDate":"2025-08-15","warehouseStock":{"own":18,"crossdocking":10},"supplierPricing":[{"supplier":"Ingram","cost":905,"stock":18,"deliveryDays":3,"reliability":{"onTimePercent":96,"incidentRate":2.1,"rating":4.5}},{"supplier":"TechData","cost":899,"stock":28,"deliveryDays":2,"reliability":{"onTimePercent":91,"incidentRate":4.3,"rating":3.8}},{"supplier":"VIP","cost":910,"stock":15,"deliveryDays":3,"reliability":{"onTimePercent":78,"incidentRate":8.5,"rating":3.0}}],"specs":{"RAM":"12GB","Almacenamiento":"256GB","Pantalla":"13.2\" OLED","Procesador":"Kirin 9000s","Batería":"10100mAh"}}');

INSERT INTO product_translations (product_id, locale, name, descripcion, slug) VALUES
(17, 'es', 'Huawei MatePad Pro 13.2"', 'Tablet premium con pantalla OLED gigante y M-Pencil de 3ª generación.', 'huawei-matepad-pro-132'),
(17, 'en', 'Huawei MatePad Pro 13.2"', 'Premium tablet with giant OLED display and 3rd gen M-Pencil.', 'huawei-matepad-pro-132'),
(17, 'fr', 'Huawei MatePad Pro 13.2"', 'Tablette premium avec écran OLED géant et M-Pencil 3ème génération.', 'huawei-matepad-pro-132');

-- 18: Acer Swift Go 14 OLED i5
INSERT INTO products (id, sku, nombre, proveedor, coste, pvp, stock, estado, content) VALUES
(18, 'ACER-SWIFT-GO-14', 'Acer Swift Go 14 OLED i5', 'Ingram', 749.00, 899.00, 45, 'activo',
 '{"ean":"4711121558429","brand":"Acer","category":"Laptops","thumbnail":"/placeholder.svg","weight":1.25,"hasCompetitorLowerPrice":true,"lastSaleDate":"2026-02-04","lastVisitDate":"2026-02-09","warehouseStock":{"own":30,"crossdocking":15},"supplierPricing":[{"supplier":"Ingram","cost":749,"stock":45,"deliveryDays":1,"reliability":{"onTimePercent":96,"incidentRate":2.1,"rating":4.5}},{"supplier":"TechData","cost":755,"stock":32,"deliveryDays":2,"reliability":{"onTimePercent":91,"incidentRate":4.3,"rating":3.8}},{"supplier":"VIP","cost":745,"stock":20,"deliveryDays":3,"reliability":{"onTimePercent":78,"incidentRate":8.5,"rating":3.0}}],"specs":{"RAM":"16GB","Almacenamiento":"512GB SSD","Pantalla":"14\" 2.8K OLED","Procesador":"Intel Core i5-1335U","Batería":"65Wh"}}');

INSERT INTO product_translations (product_id, locale, name, descripcion, slug) VALUES
(18, 'es', 'Acer Swift Go 14', 'Ultrabook accesible con pantalla OLED y diseño ultraligero.', 'acer-swift-go-14'),
(18, 'en', 'Acer Swift Go 14', 'Affordable ultrabook with OLED display and ultralight design.', 'acer-swift-go-14'),
(18, 'fr', 'Acer Swift Go 14', 'Ultrabook accessible avec écran OLED et design ultra-léger.', 'acer-swift-go-14');

-- 19: Nothing Phone (2) 256GB Blanco
INSERT INTO products (id, sku, nombre, proveedor, coste, pvp, stock, estado, content) VALUES
(19, 'NOTHING-PHONE2-256', 'Nothing Phone (2) 256GB Blanco', 'VIP', 549.00, 699.00, 67, 'activo',
 '{"ean":"6934177793806","brand":"Nothing","category":"Smartphones","thumbnail":"/placeholder.svg","weight":0.20,"hasCompetitorLowerPrice":false,"lastSaleDate":"2026-02-09","lastVisitDate":"2026-02-10","warehouseStock":{"own":45,"crossdocking":22},"supplierPricing":[{"supplier":"Ingram","cost":555,"stock":40,"deliveryDays":2,"reliability":{"onTimePercent":96,"incidentRate":2.1,"rating":4.5}},{"supplier":"TechData","cost":560,"stock":35,"deliveryDays":2,"reliability":{"onTimePercent":91,"incidentRate":4.3,"rating":3.8}},{"supplier":"VIP","cost":549,"stock":67,"deliveryDays":1,"reliability":{"onTimePercent":78,"incidentRate":8.5,"rating":3.0}}],"specs":{"RAM":"12GB","Almacenamiento":"256GB","Pantalla":"6.7\" LTPO OLED","Procesador":"Snapdragon 8+ Gen 1","Batería":"4700mAh"}}');

INSERT INTO product_translations (product_id, locale, name, descripcion, slug) VALUES
(19, 'es', 'Nothing Phone (2)', 'Diseño único con interfaz Glyph y Nothing OS minimalista.', 'nothing-phone-2'),
(19, 'en', 'Nothing Phone (2)', 'Unique design with Glyph interface and minimalist Nothing OS.', 'nothing-phone-2'),
(19, 'fr', 'Nothing Phone (2)', 'Design unique avec interface Glyph et Nothing OS minimaliste.', 'nothing-phone-2');

-- 20: Samsung Odyssey G9 49" DQHD
INSERT INTO products (id, sku, nombre, proveedor, coste, pvp, stock, estado, content) VALUES
(20, 'SAMSUNG-ODYSSEY-G9', 'Samsung Odyssey G9 49" DQHD', 'Ingram', 1099.00, 1349.00, 9, 'activo',
 '{"ean":"8806092080379","brand":"Samsung","category":"Monitores","thumbnail":"/placeholder.svg","weight":14.5,"hasCompetitorLowerPrice":false,"lastSaleDate":"2025-11-10","lastVisitDate":"2025-12-01","warehouseStock":{"own":5,"crossdocking":4},"supplierPricing":[{"supplier":"Ingram","cost":1099,"stock":9,"deliveryDays":3,"reliability":{"onTimePercent":96,"incidentRate":2.1,"rating":4.5}},{"supplier":"TechData","cost":1110,"stock":5,"deliveryDays":4,"reliability":{"onTimePercent":91,"incidentRate":4.3,"rating":3.8}},{"supplier":"VIP","cost":1105,"stock":4,"deliveryDays":5,"reliability":{"onTimePercent":78,"incidentRate":8.5,"rating":3.0}}],"specs":{"Resolución":"5120x1440","Panel":"VA Curvo 1000R","Tasa Refresco":"240Hz","Tiempo Respuesta":"1ms","HDR":"HDR1000"}}');

INSERT INTO product_translations (product_id, locale, name, descripcion, slug) VALUES
(20, 'es', 'Samsung Odyssey G9', 'Monitor gaming ultra-wide curvo con experiencia inmersiva de 49".', 'samsung-odyssey-g9'),
(20, 'en', 'Samsung Odyssey G9', 'Curved ultra-wide gaming monitor with 49" immersive experience.', 'samsung-odyssey-g9'),
(20, 'fr', 'Samsung Odyssey G9', 'Moniteur gaming ultra-wide incurvé avec expérience immersive de 49".', 'samsung-odyssey-g9');

-- Reset sequence
SELECT setval('products_id_seq', (SELECT MAX(id) FROM products));
