export type Supplier = 'Ingram' | 'TechData' | 'VIP';

export type StockLevel = 'high' | 'medium' | 'low' | 'none';

export interface SupplierReliability {
  onTimePercent: number;
  incidentRate: number;
  rating: number;
}

export interface SupplierPricing {
  supplier: Supplier;
  cost: number;
  stock: number;
  deliveryDays: number;
  reliability: SupplierReliability;
}

export interface Product {
  id: string;
  sku: string;
  ean: string;
  name: string;
  brand: string;
  category: string;
  thumbnail: string;
  mainSupplier: Supplier;
  costPrice: number;
  salePrice: number;
  stock: number;
  stockLevel: StockLevel;
  isActive: boolean;
  hasCompetitorLowerPrice: boolean;
  weight: number;
  lastSaleDate: string;
  lastVisitDate: string;
  warehouseStock: { own: number; crossdocking: number };
  supplierPricing: SupplierPricing[];
  specs: Record<string, string>;
  descriptions: {
    es: { title: string; description: string };
    en: { title: string; description: string };
    fr: { title: string; description: string };
  };
}

const getStockLevel = (stock: number): StockLevel => {
  if (stock === 0) return 'none';
  if (stock < 10) return 'low';
  if (stock < 50) return 'medium';
  return 'high';
};

const reliabilityIngram: SupplierReliability = { onTimePercent: 96, incidentRate: 2.1, rating: 4.5 };
const reliabilityTechData: SupplierReliability = { onTimePercent: 91, incidentRate: 4.3, rating: 3.8 };
const reliabilityVIP: SupplierReliability = { onTimePercent: 78, incidentRate: 8.5, rating: 3.0 };

export const mockProducts: Product[] = [
  {
    id: '1', sku: 'SM-S928B-256-BK', ean: '8806095373287',
    name: 'Samsung Galaxy S24 Ultra 256GB Negro', brand: 'Samsung', category: 'Smartphones',
    thumbnail: '/placeholder.svg', mainSupplier: 'Ingram',
    costPrice: 1089.00, salePrice: 1399.00, stock: 145, stockLevel: 'high',
    isActive: true, hasCompetitorLowerPrice: false, weight: 0.23,
    lastSaleDate: '2026-02-09', lastVisitDate: '2026-02-10',
    warehouseStock: { own: 100, crossdocking: 45 },
    supplierPricing: [
      { supplier: 'Ingram', cost: 1089.00, stock: 145, deliveryDays: 1, reliability: reliabilityIngram },
      { supplier: 'TechData', cost: 1095.00, stock: 89, deliveryDays: 2, reliability: reliabilityTechData },
      { supplier: 'VIP', cost: 1092.00, stock: 34, deliveryDays: 3, reliability: reliabilityVIP },
    ],
    specs: { RAM: '12GB', Almacenamiento: '256GB', Pantalla: '6.8" Dynamic AMOLED', Procesador: 'Snapdragon 8 Gen 3', Batería: '5000mAh' },
    descriptions: {
      es: { title: 'Samsung Galaxy S24 Ultra', description: 'El smartphone más potente de Samsung con S Pen integrado y cámara de 200MP.' },
      en: { title: 'Samsung Galaxy S24 Ultra', description: 'Samsung\'s most powerful smartphone with integrated S Pen and 200MP camera.' },
      fr: { title: 'Samsung Galaxy S24 Ultra', description: 'Le smartphone le plus puissant de Samsung avec S Pen intégré et caméra 200MP.' },
    },
  },
  {
    id: '2', sku: 'IPHONE15PRO-256-TI', ean: '194253401834',
    name: 'iPhone 15 Pro 256GB Titanio Natural', brand: 'Apple', category: 'Smartphones',
    thumbnail: '/placeholder.svg', mainSupplier: 'TechData',
    costPrice: 1149.00, salePrice: 1319.00, stock: 67, stockLevel: 'high',
    isActive: true, hasCompetitorLowerPrice: true, weight: 0.19,
    lastSaleDate: '2026-02-08', lastVisitDate: '2026-02-10',
    warehouseStock: { own: 50, crossdocking: 17 },
    supplierPricing: [
      { supplier: 'Ingram', cost: 1145.00, stock: 45, deliveryDays: 2, reliability: reliabilityIngram },
      { supplier: 'TechData', cost: 1149.00, stock: 67, deliveryDays: 1, reliability: reliabilityTechData },
      { supplier: 'VIP', cost: 1142.00, stock: 12, deliveryDays: 4, reliability: reliabilityVIP },
    ],
    specs: { RAM: '8GB', Almacenamiento: '256GB', Pantalla: '6.1" Super Retina XDR', Procesador: 'A17 Pro', Batería: '3274mAh' },
    descriptions: {
      es: { title: 'iPhone 15 Pro', description: 'Diseño de titanio, chip A17 Pro y el sistema de cámaras más avanzado de iPhone.' },
      en: { title: 'iPhone 15 Pro', description: 'Titanium design, A17 Pro chip and iPhone\'s most advanced camera system.' },
      fr: { title: 'iPhone 15 Pro', description: 'Design en titane, puce A17 Pro et le système de caméras le plus avancé d\'iPhone.' },
    },
  },
  {
    id: '3', sku: 'LNV-TP-X1C-G11', ean: '196802389544',
    name: 'Lenovo ThinkPad X1 Carbon Gen 11', brand: 'Lenovo', category: 'Laptops',
    thumbnail: '/placeholder.svg', mainSupplier: 'Ingram',
    costPrice: 1589.00, salePrice: 1899.00, stock: 23, stockLevel: 'medium',
    isActive: true, hasCompetitorLowerPrice: false, weight: 1.12,
    lastSaleDate: '2026-02-05', lastVisitDate: '2026-02-09',
    warehouseStock: { own: 15, crossdocking: 8 },
    supplierPricing: [
      { supplier: 'Ingram', cost: 1589.00, stock: 23, deliveryDays: 2, reliability: reliabilityIngram },
      { supplier: 'TechData', cost: 1599.00, stock: 15, deliveryDays: 3, reliability: reliabilityTechData },
      { supplier: 'VIP', cost: 1595.00, stock: 8, deliveryDays: 5, reliability: reliabilityVIP },
    ],
    specs: { RAM: '16GB', Almacenamiento: '512GB SSD', Pantalla: '14" 2.8K OLED', Procesador: 'Intel Core i7-1365U', Batería: '57Wh' },
    descriptions: {
      es: { title: 'ThinkPad X1 Carbon Gen 11', description: 'Ultrabook empresarial premium con pantalla OLED y hasta 15 horas de batería.' },
      en: { title: 'ThinkPad X1 Carbon Gen 11', description: 'Premium business ultrabook with OLED display and up to 15 hours battery.' },
      fr: { title: 'ThinkPad X1 Carbon Gen 11', description: 'Ultrabook professionnel premium avec écran OLED et jusqu\'à 15h d\'autonomie.' },
    },
  },
  {
    id: '4', sku: 'IPAD-PRO-12-M2-256', ean: '194253265511',
    name: 'iPad Pro 12.9" M2 256GB WiFi', brand: 'Apple', category: 'Tablets',
    thumbnail: '/placeholder.svg', mainSupplier: 'VIP',
    costPrice: 1199.00, salePrice: 1449.00, stock: 8, stockLevel: 'low',
    isActive: true, hasCompetitorLowerPrice: true, weight: 0.68,
    lastSaleDate: '2026-01-20', lastVisitDate: '2026-02-07',
    warehouseStock: { own: 3, crossdocking: 5 },
    supplierPricing: [
      { supplier: 'Ingram', cost: 1195.00, stock: 12, deliveryDays: 2, reliability: reliabilityIngram },
      { supplier: 'TechData', cost: 1205.00, stock: 5, deliveryDays: 3, reliability: reliabilityTechData },
      { supplier: 'VIP', cost: 1199.00, stock: 8, deliveryDays: 1, reliability: reliabilityVIP },
    ],
    specs: { RAM: '8GB', Almacenamiento: '256GB', Pantalla: '12.9" Liquid Retina XDR', Procesador: 'Apple M2', Batería: '40.88Wh' },
    descriptions: {
      es: { title: 'iPad Pro 12.9" M2', description: 'La tablet más potente de Apple con chip M2 y pantalla Liquid Retina XDR.' },
      en: { title: 'iPad Pro 12.9" M2', description: 'Apple\'s most powerful tablet with M2 chip and Liquid Retina XDR display.' },
      fr: { title: 'iPad Pro 12.9" M2', description: 'La tablette la plus puissante d\'Apple avec puce M2 et écran Liquid Retina XDR.' },
    },
  },
  {
    id: '5', sku: 'SM-TAB-S9U-256', ean: '8806095073149',
    name: 'Samsung Galaxy Tab S9 Ultra 256GB', brand: 'Samsung', category: 'Tablets',
    thumbnail: '/placeholder.svg', mainSupplier: 'TechData',
    costPrice: 1099.00, salePrice: 1299.00, stock: 34, stockLevel: 'medium',
    isActive: true, hasCompetitorLowerPrice: false, weight: 0.73,
    lastSaleDate: '2026-02-03', lastVisitDate: '2026-02-10',
    warehouseStock: { own: 20, crossdocking: 14 },
    supplierPricing: [
      { supplier: 'Ingram', cost: 1105.00, stock: 22, deliveryDays: 2, reliability: reliabilityIngram },
      { supplier: 'TechData', cost: 1099.00, stock: 34, deliveryDays: 1, reliability: reliabilityTechData },
      { supplier: 'VIP', cost: 1110.00, stock: 15, deliveryDays: 3, reliability: reliabilityVIP },
    ],
    specs: { RAM: '12GB', Almacenamiento: '256GB', Pantalla: '14.6" Dynamic AMOLED 2X', Procesador: 'Snapdragon 8 Gen 2', Batería: '11200mAh' },
    descriptions: {
      es: { title: 'Galaxy Tab S9 Ultra', description: 'Tablet Android premium con pantalla gigante de 14.6" y S Pen incluido.' },
      en: { title: 'Galaxy Tab S9 Ultra', description: 'Premium Android tablet with giant 14.6" display and S Pen included.' },
      fr: { title: 'Galaxy Tab S9 Ultra', description: 'Tablette Android premium avec écran géant de 14.6" et S Pen inclus.' },
    },
  },
  {
    id: '6', sku: 'HP-SPECTRE-X360-14', ean: '196548723844',
    name: 'HP Spectre x360 14" 2-en-1', brand: 'HP', category: 'Laptops',
    thumbnail: '/placeholder.svg', mainSupplier: 'Ingram',
    costPrice: 1349.00, salePrice: 1599.00, stock: 0, stockLevel: 'none',
    isActive: false, hasCompetitorLowerPrice: false, weight: 1.36,
    lastSaleDate: '2025-06-15', lastVisitDate: '2025-07-01',
    warehouseStock: { own: 0, crossdocking: 0 },
    supplierPricing: [
      { supplier: 'Ingram', cost: 1349.00, stock: 0, deliveryDays: 7, reliability: reliabilityIngram },
      { supplier: 'TechData', cost: 1355.00, stock: 0, deliveryDays: 10, reliability: reliabilityTechData },
      { supplier: 'VIP', cost: 1360.00, stock: 0, deliveryDays: 14, reliability: reliabilityVIP },
    ],
    specs: { RAM: '16GB', Almacenamiento: '1TB SSD', Pantalla: '13.5" 3K2K OLED', Procesador: 'Intel Core i7-1355U', Batería: '66Wh' },
    descriptions: {
      es: { title: 'HP Spectre x360 14"', description: 'Convertible premium con diseño joya y pantalla OLED táctil.' },
      en: { title: 'HP Spectre x360 14"', description: 'Premium convertible with gem-cut design and OLED touchscreen.' },
      fr: { title: 'HP Spectre x360 14"', description: 'Convertible premium au design bijou et écran tactile OLED.' },
    },
  },
  {
    id: '7', sku: 'PIXEL-8-PRO-256', ean: '840244702014',
    name: 'Google Pixel 8 Pro 256GB Obsidiana', brand: 'Google', category: 'Smartphones',
    thumbnail: '/placeholder.svg', mainSupplier: 'VIP',
    costPrice: 899.00, salePrice: 1099.00, stock: 56, stockLevel: 'high',
    isActive: true, hasCompetitorLowerPrice: false, weight: 0.21,
    lastSaleDate: '2026-02-09', lastVisitDate: '2026-02-10',
    warehouseStock: { own: 40, crossdocking: 16 },
    supplierPricing: [
      { supplier: 'Ingram', cost: 905.00, stock: 33, deliveryDays: 2, reliability: reliabilityIngram },
      { supplier: 'TechData', cost: 910.00, stock: 28, deliveryDays: 2, reliability: reliabilityTechData },
      { supplier: 'VIP', cost: 899.00, stock: 56, deliveryDays: 1, reliability: reliabilityVIP },
    ],
    specs: { RAM: '12GB', Almacenamiento: '256GB', Pantalla: '6.7" LTPO OLED', Procesador: 'Google Tensor G3', Batería: '5050mAh' },
    descriptions: {
      es: { title: 'Google Pixel 8 Pro', description: 'El mejor teléfono de Google con IA avanzada y 7 años de actualizaciones.' },
      en: { title: 'Google Pixel 8 Pro', description: 'Google\'s best phone with advanced AI and 7 years of updates.' },
      fr: { title: 'Google Pixel 8 Pro', description: 'Le meilleur téléphone de Google avec IA avancée et 7 ans de mises à jour.' },
    },
  },
  {
    id: '8', sku: 'DELL-XPS-15-9530', ean: '884116446729',
    name: 'Dell XPS 15 9530 i7 RTX 4060', brand: 'Dell', category: 'Laptops',
    thumbnail: '/placeholder.svg', mainSupplier: 'TechData',
    costPrice: 1799.00, salePrice: 2199.00, stock: 12, stockLevel: 'medium',
    isActive: true, hasCompetitorLowerPrice: true, weight: 1.86,
    lastSaleDate: '2026-02-01', lastVisitDate: '2026-02-10',
    warehouseStock: { own: 8, crossdocking: 4 },
    supplierPricing: [
      { supplier: 'Ingram', cost: 1785.00, stock: 8, deliveryDays: 3, reliability: reliabilityIngram },
      { supplier: 'TechData', cost: 1799.00, stock: 12, deliveryDays: 2, reliability: reliabilityTechData },
      { supplier: 'VIP', cost: 1810.00, stock: 5, deliveryDays: 4, reliability: reliabilityVIP },
    ],
    specs: { RAM: '32GB', Almacenamiento: '1TB SSD', Pantalla: '15.6" 3.5K OLED', Procesador: 'Intel Core i7-13700H', GPU: 'NVIDIA RTX 4060' },
    descriptions: {
      es: { title: 'Dell XPS 15 9530', description: 'Laptop creator premium con gráfica dedicada RTX 4060 y pantalla OLED.' },
      en: { title: 'Dell XPS 15 9530', description: 'Premium creator laptop with dedicated RTX 4060 graphics and OLED display.' },
      fr: { title: 'Dell XPS 15 9530', description: 'Laptop creator premium avec GPU RTX 4060 et écran OLED.' },
    },
  },
  {
    id: '9', sku: 'XIAOMI-14-PRO-512', ean: '6941812739013',
    name: 'Xiaomi 14 Pro 512GB Negro', brand: 'Xiaomi', category: 'Smartphones',
    thumbnail: '/placeholder.svg', mainSupplier: 'Ingram',
    costPrice: 799.00, salePrice: 999.00, stock: 89, stockLevel: 'high',
    isActive: true, hasCompetitorLowerPrice: false, weight: 0.22,
    lastSaleDate: '2026-02-10', lastVisitDate: '2026-02-10',
    warehouseStock: { own: 60, crossdocking: 29 },
    supplierPricing: [
      { supplier: 'Ingram', cost: 799.00, stock: 89, deliveryDays: 1, reliability: reliabilityIngram },
      { supplier: 'TechData', cost: 805.00, stock: 45, deliveryDays: 2, reliability: reliabilityTechData },
      { supplier: 'VIP', cost: 810.00, stock: 67, deliveryDays: 2, reliability: reliabilityVIP },
    ],
    specs: { RAM: '12GB', Almacenamiento: '512GB', Pantalla: '6.73" LTPO AMOLED', Procesador: 'Snapdragon 8 Gen 3', Batería: '4880mAh' },
    descriptions: {
      es: { title: 'Xiaomi 14 Pro', description: 'Flagship con cámara Leica y carga ultrarrápida de 120W.' },
      en: { title: 'Xiaomi 14 Pro', description: 'Flagship with Leica camera and 120W ultra-fast charging.' },
      fr: { title: 'Xiaomi 14 Pro', description: 'Flagship avec caméra Leica et charge ultra-rapide 120W.' },
    },
  },
  {
    id: '10', sku: 'ASUS-ROG-FLOW-Z13', ean: '195553558549',
    name: 'ASUS ROG Flow Z13 Gaming Tablet', brand: 'ASUS', category: 'Tablets',
    thumbnail: '/placeholder.svg', mainSupplier: 'VIP',
    costPrice: 1499.00, salePrice: 1849.00, stock: 5, stockLevel: 'low',
    isActive: true, hasCompetitorLowerPrice: false, weight: 1.18,
    lastSaleDate: '2026-01-15', lastVisitDate: '2026-02-05',
    warehouseStock: { own: 2, crossdocking: 3 },
    supplierPricing: [
      { supplier: 'Ingram', cost: 1510.00, stock: 3, deliveryDays: 4, reliability: reliabilityIngram },
      { supplier: 'TechData', cost: 1505.00, stock: 4, deliveryDays: 3, reliability: reliabilityTechData },
      { supplier: 'VIP', cost: 1499.00, stock: 5, deliveryDays: 2, reliability: reliabilityVIP },
    ],
    specs: { RAM: '16GB', Almacenamiento: '512GB SSD', Pantalla: '13.4" 4K 60Hz', Procesador: 'Intel Core i9-13900H', GPU: 'NVIDIA RTX 4060' },
    descriptions: {
      es: { title: 'ASUS ROG Flow Z13', description: 'Tablet gaming 2-en-1 con potencia de portátil y GPU externa opcional.' },
      en: { title: 'ASUS ROG Flow Z13', description: '2-in-1 gaming tablet with laptop power and optional external GPU.' },
      fr: { title: 'ASUS ROG Flow Z13', description: 'Tablette gaming 2-en-1 avec puissance laptop et GPU externe optionnel.' },
    },
  },
  {
    id: '11', sku: 'ONEPLUS-12-256-GR', ean: '6921815622178',
    name: 'OnePlus 12 256GB Verde Silky', brand: 'OnePlus', category: 'Smartphones',
    thumbnail: '/placeholder.svg', mainSupplier: 'TechData',
    costPrice: 749.00, salePrice: 899.00, stock: 42, stockLevel: 'medium',
    isActive: true, hasCompetitorLowerPrice: true, weight: 0.22,
    lastSaleDate: '2026-02-07', lastVisitDate: '2026-02-09',
    warehouseStock: { own: 30, crossdocking: 12 },
    supplierPricing: [
      { supplier: 'Ingram', cost: 745.00, stock: 28, deliveryDays: 2, reliability: reliabilityIngram },
      { supplier: 'TechData', cost: 749.00, stock: 42, deliveryDays: 1, reliability: reliabilityTechData },
      { supplier: 'VIP', cost: 755.00, stock: 35, deliveryDays: 2, reliability: reliabilityVIP },
    ],
    specs: { RAM: '12GB', Almacenamiento: '256GB', Pantalla: '6.82" LTPO AMOLED', Procesador: 'Snapdragon 8 Gen 3', Batería: '5400mAh' },
    descriptions: {
      es: { title: 'OnePlus 12', description: 'Rendimiento flagship con carga de 100W y cámara Hasselblad.' },
      en: { title: 'OnePlus 12', description: 'Flagship performance with 100W charging and Hasselblad camera.' },
      fr: { title: 'OnePlus 12', description: 'Performance flagship avec charge 100W et caméra Hasselblad.' },
    },
  },
  {
    id: '12', sku: 'MACBOOK-PRO-14-M3', ean: '194253943396',
    name: 'MacBook Pro 14" M3 Pro 512GB', brand: 'Apple', category: 'Laptops',
    thumbnail: '/placeholder.svg', mainSupplier: 'Ingram',
    costPrice: 1899.00, salePrice: 2299.00, stock: 19, stockLevel: 'medium',
    isActive: true, hasCompetitorLowerPrice: false, weight: 1.55,
    lastSaleDate: '2026-02-06', lastVisitDate: '2026-02-10',
    warehouseStock: { own: 12, crossdocking: 7 },
    supplierPricing: [
      { supplier: 'Ingram', cost: 1899.00, stock: 19, deliveryDays: 1, reliability: reliabilityIngram },
      { supplier: 'TechData', cost: 1915.00, stock: 12, deliveryDays: 2, reliability: reliabilityTechData },
      { supplier: 'VIP', cost: 1920.00, stock: 8, deliveryDays: 3, reliability: reliabilityVIP },
    ],
    specs: { RAM: '18GB', Almacenamiento: '512GB SSD', Pantalla: '14.2" Liquid Retina XDR', Procesador: 'Apple M3 Pro', Batería: '72.4Wh' },
    descriptions: {
      es: { title: 'MacBook Pro 14" M3 Pro', description: 'Potencia pro con chip M3 Pro y hasta 17 horas de batería.' },
      en: { title: 'MacBook Pro 14" M3 Pro', description: 'Pro power with M3 Pro chip and up to 17 hours of battery.' },
      fr: { title: 'MacBook Pro 14" M3 Pro', description: 'Puissance pro avec puce M3 Pro et jusqu\'à 17h d\'autonomie.' },
    },
  },
  {
    id: '13', sku: 'SM-FOLD5-512-BK', ean: '8806095193755',
    name: 'Samsung Galaxy Z Fold5 512GB', brand: 'Samsung', category: 'Smartphones',
    thumbnail: '/placeholder.svg', mainSupplier: 'Ingram',
    costPrice: 1599.00, salePrice: 1899.00, stock: 15, stockLevel: 'medium',
    isActive: true, hasCompetitorLowerPrice: false, weight: 0.25,
    lastSaleDate: '2026-01-28', lastVisitDate: '2026-02-08',
    warehouseStock: { own: 10, crossdocking: 5 },
    supplierPricing: [
      { supplier: 'Ingram', cost: 1599.00, stock: 15, deliveryDays: 2, reliability: reliabilityIngram },
      { supplier: 'TechData', cost: 1610.00, stock: 8, deliveryDays: 3, reliability: reliabilityTechData },
      { supplier: 'VIP', cost: 1605.00, stock: 6, deliveryDays: 3, reliability: reliabilityVIP },
    ],
    specs: { RAM: '12GB', Almacenamiento: '512GB', Pantalla: '7.6" Dynamic AMOLED 2X', Procesador: 'Snapdragon 8 Gen 2', Batería: '4400mAh' },
    descriptions: {
      es: { title: 'Galaxy Z Fold5', description: 'El plegable más avanzado con S Pen compatible y Flex Mode.' },
      en: { title: 'Galaxy Z Fold5', description: 'The most advanced foldable with S Pen support and Flex Mode.' },
      fr: { title: 'Galaxy Z Fold5', description: 'Le pliable le plus avancé avec S Pen compatible et Flex Mode.' },
    },
  },
  {
    id: '14', sku: 'SURFACE-PRO-9-I7', ean: '889842929768',
    name: 'Microsoft Surface Pro 9 i7 16GB', brand: 'Microsoft', category: 'Tablets',
    thumbnail: '/placeholder.svg', mainSupplier: 'TechData',
    costPrice: 1449.00, salePrice: 1749.00, stock: 7, stockLevel: 'low',
    isActive: true, hasCompetitorLowerPrice: true, weight: 0.88,
    lastSaleDate: '2026-01-10', lastVisitDate: '2026-02-02',
    warehouseStock: { own: 4, crossdocking: 3 },
    supplierPricing: [
      { supplier: 'Ingram', cost: 1439.00, stock: 5, deliveryDays: 3, reliability: reliabilityIngram },
      { supplier: 'TechData', cost: 1449.00, stock: 7, deliveryDays: 2, reliability: reliabilityTechData },
      { supplier: 'VIP', cost: 1455.00, stock: 3, deliveryDays: 4, reliability: reliabilityVIP },
    ],
    specs: { RAM: '16GB', Almacenamiento: '256GB SSD', Pantalla: '13" PixelSense Flow', Procesador: 'Intel Core i7-1265U', Batería: '47.7Wh' },
    descriptions: {
      es: { title: 'Surface Pro 9', description: 'La tablet que reemplaza tu portátil con Windows 11 y 5G opcional.' },
      en: { title: 'Surface Pro 9', description: 'The tablet that replaces your laptop with Windows 11 and optional 5G.' },
      fr: { title: 'Surface Pro 9', description: 'La tablette qui remplace votre laptop avec Windows 11 et 5G optionnel.' },
    },
  },
  {
    id: '15', sku: 'RAZER-BLADE-15-4080', ean: '810056140175',
    name: 'Razer Blade 15 RTX 4080 i9', brand: 'Razer', category: 'Laptops',
    thumbnail: '/placeholder.svg', mainSupplier: 'VIP',
    costPrice: 2899.00, salePrice: 3499.00, stock: 3, stockLevel: 'low',
    isActive: true, hasCompetitorLowerPrice: false, weight: 2.01,
    lastSaleDate: '2025-12-20', lastVisitDate: '2026-01-15',
    warehouseStock: { own: 1, crossdocking: 2 },
    supplierPricing: [
      { supplier: 'Ingram', cost: 2920.00, stock: 2, deliveryDays: 5, reliability: reliabilityIngram },
      { supplier: 'TechData', cost: 2910.00, stock: 2, deliveryDays: 4, reliability: reliabilityTechData },
      { supplier: 'VIP', cost: 2899.00, stock: 3, deliveryDays: 3, reliability: reliabilityVIP },
    ],
    specs: { RAM: '32GB', Almacenamiento: '1TB SSD', Pantalla: '15.6" QHD 240Hz', Procesador: 'Intel Core i9-13950HX', GPU: 'NVIDIA RTX 4080' },
    descriptions: {
      es: { title: 'Razer Blade 15', description: 'Gaming laptop premium con chasis de aluminio unibody y 240Hz.' },
      en: { title: 'Razer Blade 15', description: 'Premium gaming laptop with unibody aluminum chassis and 240Hz.' },
      fr: { title: 'Razer Blade 15', description: 'Laptop gaming premium avec châssis aluminium unibody et 240Hz.' },
    },
  },
  {
    id: '16', sku: 'SONY-XPERIA-1-V', ean: '4549292216936',
    name: 'Sony Xperia 1 V 256GB Negro', brand: 'Sony', category: 'Smartphones',
    thumbnail: '/placeholder.svg', mainSupplier: 'Ingram',
    costPrice: 1199.00, salePrice: 1399.00, stock: 11, stockLevel: 'medium',
    isActive: true, hasCompetitorLowerPrice: false, weight: 0.19,
    lastSaleDate: '2025-08-10', lastVisitDate: '2025-09-01',
    warehouseStock: { own: 6, crossdocking: 5 },
    supplierPricing: [
      { supplier: 'Ingram', cost: 1199.00, stock: 11, deliveryDays: 2, reliability: reliabilityIngram },
      { supplier: 'TechData', cost: 1210.00, stock: 6, deliveryDays: 3, reliability: reliabilityTechData },
      { supplier: 'VIP', cost: 1205.00, stock: 4, deliveryDays: 4, reliability: reliabilityVIP },
    ],
    specs: { RAM: '12GB', Almacenamiento: '256GB', Pantalla: '6.5" 4K OLED 120Hz', Procesador: 'Snapdragon 8 Gen 2', Batería: '5000mAh' },
    descriptions: {
      es: { title: 'Sony Xperia 1 V', description: 'El smartphone para creadores con pantalla 4K y tecnología Alpha.' },
      en: { title: 'Sony Xperia 1 V', description: 'The smartphone for creators with 4K display and Alpha technology.' },
      fr: { title: 'Sony Xperia 1 V', description: 'Le smartphone pour créateurs avec écran 4K et technologie Alpha.' },
    },
  },
  {
    id: '17', sku: 'HUAWEI-MATEPAD-PRO', ean: '6942103118739',
    name: 'Huawei MatePad Pro 13.2" 256GB', brand: 'Huawei', category: 'Tablets',
    thumbnail: '/placeholder.svg', mainSupplier: 'TechData',
    costPrice: 899.00, salePrice: 1099.00, stock: 28, stockLevel: 'medium',
    isActive: true, hasCompetitorLowerPrice: false, weight: 0.58,
    lastSaleDate: '2025-07-20', lastVisitDate: '2025-08-15',
    warehouseStock: { own: 18, crossdocking: 10 },
    supplierPricing: [
      { supplier: 'Ingram', cost: 905.00, stock: 18, deliveryDays: 3, reliability: reliabilityIngram },
      { supplier: 'TechData', cost: 899.00, stock: 28, deliveryDays: 2, reliability: reliabilityTechData },
      { supplier: 'VIP', cost: 910.00, stock: 15, deliveryDays: 3, reliability: reliabilityVIP },
    ],
    specs: { RAM: '12GB', Almacenamiento: '256GB', Pantalla: '13.2" OLED', Procesador: 'Kirin 9000s', Batería: '10100mAh' },
    descriptions: {
      es: { title: 'Huawei MatePad Pro 13.2"', description: 'Tablet premium con pantalla OLED gigante y M-Pencil de 3ª generación.' },
      en: { title: 'Huawei MatePad Pro 13.2"', description: 'Premium tablet with giant OLED display and 3rd gen M-Pencil.' },
      fr: { title: 'Huawei MatePad Pro 13.2"', description: 'Tablette premium avec écran OLED géant et M-Pencil 3ème génération.' },
    },
  },
  {
    id: '18', sku: 'ACER-SWIFT-GO-14', ean: '4711121558429',
    name: 'Acer Swift Go 14 OLED i5', brand: 'Acer', category: 'Laptops',
    thumbnail: '/placeholder.svg', mainSupplier: 'Ingram',
    costPrice: 749.00, salePrice: 899.00, stock: 45, stockLevel: 'medium',
    isActive: true, hasCompetitorLowerPrice: true, weight: 1.25,
    lastSaleDate: '2026-02-04', lastVisitDate: '2026-02-09',
    warehouseStock: { own: 30, crossdocking: 15 },
    supplierPricing: [
      { supplier: 'Ingram', cost: 749.00, stock: 45, deliveryDays: 1, reliability: reliabilityIngram },
      { supplier: 'TechData', cost: 755.00, stock: 32, deliveryDays: 2, reliability: reliabilityTechData },
      { supplier: 'VIP', cost: 745.00, stock: 20, deliveryDays: 3, reliability: reliabilityVIP },
    ],
    specs: { RAM: '16GB', Almacenamiento: '512GB SSD', Pantalla: '14" 2.8K OLED', Procesador: 'Intel Core i5-1335U', Batería: '65Wh' },
    descriptions: {
      es: { title: 'Acer Swift Go 14', description: 'Ultrabook accesible con pantalla OLED y diseño ultraligero.' },
      en: { title: 'Acer Swift Go 14', description: 'Affordable ultrabook with OLED display and ultralight design.' },
      fr: { title: 'Acer Swift Go 14', description: 'Ultrabook accessible avec écran OLED et design ultra-léger.' },
    },
  },
  {
    id: '19', sku: 'NOTHING-PHONE2-256', ean: '6934177793806',
    name: 'Nothing Phone (2) 256GB Blanco', brand: 'Nothing', category: 'Smartphones',
    thumbnail: '/placeholder.svg', mainSupplier: 'VIP',
    costPrice: 549.00, salePrice: 699.00, stock: 67, stockLevel: 'high',
    isActive: true, hasCompetitorLowerPrice: false, weight: 0.20,
    lastSaleDate: '2026-02-09', lastVisitDate: '2026-02-10',
    warehouseStock: { own: 45, crossdocking: 22 },
    supplierPricing: [
      { supplier: 'Ingram', cost: 555.00, stock: 40, deliveryDays: 2, reliability: reliabilityIngram },
      { supplier: 'TechData', cost: 560.00, stock: 35, deliveryDays: 2, reliability: reliabilityTechData },
      { supplier: 'VIP', cost: 549.00, stock: 67, deliveryDays: 1, reliability: reliabilityVIP },
    ],
    specs: { RAM: '12GB', Almacenamiento: '256GB', Pantalla: '6.7" LTPO OLED', Procesador: 'Snapdragon 8+ Gen 1', Batería: '4700mAh' },
    descriptions: {
      es: { title: 'Nothing Phone (2)', description: 'Diseño único con interfaz Glyph y Nothing OS minimalista.' },
      en: { title: 'Nothing Phone (2)', description: 'Unique design with Glyph interface and minimalist Nothing OS.' },
      fr: { title: 'Nothing Phone (2)', description: 'Design unique avec interface Glyph et Nothing OS minimaliste.' },
    },
  },
  {
    id: '20', sku: 'SAMSUNG-ODYSSEY-G9', ean: '8806092080379',
    name: 'Samsung Odyssey G9 49" DQHD', brand: 'Samsung', category: 'Monitores',
    thumbnail: '/placeholder.svg', mainSupplier: 'Ingram',
    costPrice: 1099.00, salePrice: 1349.00, stock: 9, stockLevel: 'low',
    isActive: true, hasCompetitorLowerPrice: false, weight: 14.5,
    lastSaleDate: '2025-11-10', lastVisitDate: '2025-12-01',
    warehouseStock: { own: 5, crossdocking: 4 },
    supplierPricing: [
      { supplier: 'Ingram', cost: 1099.00, stock: 9, deliveryDays: 3, reliability: reliabilityIngram },
      { supplier: 'TechData', cost: 1110.00, stock: 5, deliveryDays: 4, reliability: reliabilityTechData },
      { supplier: 'VIP', cost: 1105.00, stock: 4, deliveryDays: 5, reliability: reliabilityVIP },
    ],
    specs: { Resolución: '5120x1440', Panel: 'VA Curvo 1000R', 'Tasa Refresco': '240Hz', 'Tiempo Respuesta': '1ms', HDR: 'HDR1000' },
    descriptions: {
      es: { title: 'Samsung Odyssey G9', description: 'Monitor gaming ultra-wide curvo con experiencia inmersiva de 49".' },
      en: { title: 'Samsung Odyssey G9', description: 'Curved ultra-wide gaming monitor with 49" immersive experience.' },
      fr: { title: 'Samsung Odyssey G9', description: 'Moniteur gaming ultra-wide incurvé avec expérience immersive de 49".' },
    },
  },
];

export const brands = ['Samsung', 'Apple', 'Lenovo', 'HP', 'Google', 'Dell', 'Xiaomi', 'ASUS', 'OnePlus', 'Microsoft', 'Razer', 'Sony', 'Huawei', 'Acer', 'Nothing'];
export const categories = ['Smartphones', 'Laptops', 'Tablets', 'Monitores'];
export const suppliers: Supplier[] = ['Ingram', 'TechData', 'VIP'];
