import { useState, useMemo, useCallback, useEffect } from 'react'
import type { FilterState } from '../types/filters'

const STORAGE_KEY = 'pim_catalog_filters'
const EMPTY_FILTERS: FilterState = {}
const DEFAULT_FILTERS: FilterState = { in_stock: true, has_images: true }

function normalizeToArray(value: string | string[] | undefined): string[] {
  if (Array.isArray(value)) return value
  if (value) return [value]
  return []
}

function loadFromStorage(): { filters: FilterState; page: number } {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw)
  } catch {
    // ignore parse errors
  }
  return { filters: DEFAULT_FILTERS, page: 1 }
}

export function useCatalogFilters() {
  const [filters, setFilters] = useState<FilterState>(() => loadFromStorage().filters)
  const [page, setPage] = useState<number>(() => loadFromStorage().page)

  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ filters, page }))
    } catch {
      // ignore quota errors
    }
  }, [filters, page])

  const selectedBrands = useMemo(() => normalizeToArray(filters.brand), [filters.brand])
  const selectedCategories = useMemo(() => normalizeToArray(filters.category), [filters.category])
  const selectedStatus = useMemo(() => normalizeToArray(filters.status), [filters.status])

  const activeCount = useMemo(() => {
    return Object.entries(filters).filter(([k, v]) => {
      if (k === 'brand') return selectedBrands.length > 0
      if (k === 'category') return selectedCategories.length > 0
      if (k === 'status') return selectedStatus.length > 0
      return v !== undefined && v !== '' && v !== false
    }).length
  }, [filters, selectedBrands, selectedCategories, selectedStatus])

  const handleFilterChange = useCallback((updates: Partial<FilterState>) => {
    setFilters((prev) => ({ ...prev, ...updates }))
    setPage(1)
  }, [])

  const handleClearFilters = useCallback(() => {
    setFilters(EMPTY_FILTERS)
    setPage(1)
  }, [])

  const handleBrandToggle = useCallback(
    (slug: string) => {
      const next = selectedBrands.includes(slug)
        ? selectedBrands.filter((b) => b !== slug)
        : [...selectedBrands, slug]
      setFilters((prev) => ({ ...prev, brand: next.length > 0 ? next : undefined }))
      setPage(1)
    },
    [selectedBrands],
  )

  const handleCategoryToggle = useCallback(
    (slug: string) => {
      const next = selectedCategories.includes(slug)
        ? selectedCategories.filter((c) => c !== slug)
        : [...selectedCategories, slug]
      setFilters((prev) => ({ ...prev, category: next.length > 0 ? next : undefined }))
      setPage(1)
    },
    [selectedCategories],
  )

  const handlePageChange = useCallback((newPage: number) => {
    setPage(newPage)
  }, [])

  return {
    filters,
    page,
    selectedBrands,
    selectedCategories,
    selectedStatus,
    activeCount,
    handleFilterChange,
    handleClearFilters,
    handleBrandToggle,
    handleCategoryToggle,
    handlePageChange,
  }
}
