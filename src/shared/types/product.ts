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
  salePriceMode:           PricingMode;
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
  groupKey?:               string;
  price:                   number;
}
export interface LangDescription {
  title:       string;
  description: string;
}
export interface Descriptions {
  es:  LangDescription;
  en?: LangDescription;
  fr?: LangDescription;
}
export interface Media {
  id:        number;
  url:       string;
  fileName:  string;
  isCover:   boolean;
  sortOrder: number;
  variantId?: number | null;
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
  price:        number | null;
  stock:        number;
  deliveryDays: number | null;
  isWinner:     boolean;
  score:        null;
}
export interface Variant {
  id:               number;
  sku:              string;
  ean:              string;
  options:          Options;
  weightKg:         number;
  stock:            number;
  stockLevel:       StockLevel;
  calculatedPrice:  number | null;
  supplierPricing:  SupplierPricing[];
  media:            Media[];
}
export interface Options {
  [key: string]: string;
}
