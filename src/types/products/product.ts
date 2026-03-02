export interface GetProductsResponse {
  data:        ProductData[];
  page:        number;
  per_page:    number;
  total:       number;
  total_pages: number;
  has_more:    boolean;
}

export interface ProductData {
  id:                      string;
  sku:                     string;
  ean:                     string;
  name:                    string;
  brand:                   string;
  category:                string;
  thumbnail:               string;
  mainSupplier:            string;
  costPrice:               number;
  salePrice:               number;
  stock:                   number;
  stockLevel:              StockLevel;
  isActive:                boolean;
  status:                  Status;
  hasCompetitorLowerPrice: boolean;
  weight:                  number;
  supplierPricing:         SupplierPricing[];
  specs:                   string[];
  descriptions:            Descriptions;
  pricingMode:             PricingMode;
  media:                   Media[];
  variants:                Variant[];
}
export interface Descriptions {
  es: Es;
}

export interface Es {
  title:       string;
  description: string;
}

export interface Media {
  id:        number;
  url:       string;
  fileName:  string;
  isCover:   boolean;
  sortOrder: number;
}

export enum PricingMode {
  Auto = "auto",
  Manual = "manual",
}

export enum Status {
  Draft = "draft",
  Active = "active",
  Inactive = "inactive",
}

export enum StockLevel {
  High = "high",
  Low = "low",
  Medium = "medium",
  None = "none",
}

export interface SupplierPricing {
  supplier:     string;
  cost:         number;
  price:        number;
  stock:        number;
  deliveryDays: number | null;
  isWinner:     boolean;
  score:        null;
}

export interface Variant {
  id:              number;
  sku:             string;
  ean:             string;
  options:         Options;
  weightKg:        number;
  stock:           number;
  stockLevel:      StockLevel;
  supplierPricing: SupplierPricing[];
}

export interface Options {
  variant?: string;
}
