import type { ProductsParams } from '@/features/catalog/services/products-action'

export type FilterState = Omit<ProductsParams, 'page' | 'per_page'>

export interface FilterOption {
  value: string
  label: string
}
