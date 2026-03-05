import { useMemo } from 'react'
import { useProducts } from '@/shared/hooks/api/useProducts'
import { useGetBrands } from '@/shared/hooks/api/useBrands'
import { useGetSuppliers } from '@/shared/hooks/api/useSuppliers'
import { useGetCategories } from '@/shared/hooks/api/useCategory'
import type { FilterState, FilterOption } from '../types/filters'

export function useCatalogData(filters: FilterState, page: number) {
  const products = useProducts({ ...filters, page })
  const brands = useGetBrands()
  const suppliers = useGetSuppliers()
  const categories = useGetCategories()

  const brandOptions = useMemo<FilterOption[]>(
    () => (brands.data ?? []).map((b) => ({ value: b.slug, label: b.name })),
    [brands.data],
  )

  const categoryOptions = useMemo<FilterOption[]>(
    () =>
      (categories.data ?? []).map((c) => {
        const es = c.translations?.es
        return { value: es?.slug ?? c.code, label: es?.name ?? c.code }
      }),
    [categories.data],
  )

  const supplierOptions = useMemo<FilterOption[]>(
    () => (suppliers.data ?? []).map((s) => ({ value: s.code, label: s.name })),
    [suppliers.data],
  )

  return {
    products,
    brandOptions,
    categoryOptions,
    supplierOptions,
  }
}
