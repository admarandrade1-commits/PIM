export type StockLevel = 'high' | 'medium' | 'low' | 'none';

export interface SupplierPricing {
  supplier: string;
  cost: number;
  price: number | null;
  stock: number;
  deliveryDays: number | null;
  isWinner: boolean;
  score: number | null;
}

export interface ProductDescriptions {
  title: string;
  description: string;
}

export interface ProductMedia {
  id: number;
  url: string;
  fileName: string;
  isCover: boolean;
  sortOrder: number;
}

export interface Product {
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
  stockLevel: StockLevel;
  isActive: boolean;
  status: 'draft' | 'active' | 'inactive';
  hasCompetitorLowerPrice: boolean;
  weight: number;
  supplierPricing: SupplierPricing[];
  specs: Record<string, string>;
  descriptions: {
    es: ProductDescriptions;
    en: ProductDescriptions;
    fr: ProductDescriptions;
  };
  pricingMode: 'auto' | 'manual';
  media: ProductMedia[];
}
