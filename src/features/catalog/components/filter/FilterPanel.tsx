import { memo } from 'react'
import { X } from 'lucide-react'
import { FilterPanelCollapsed } from './FilterPanelCollapsed'
import { SearchFilter } from './SearchFilter'
import { MultiSelectFilter } from './MultiSelectFilter'
import { PillSelectFilter } from './PillSelectFilter'
import { AvailabilityFilter } from './AvailabilityFilter'
import { PriceRangeFilter } from './PriceRangeFilter'
import { IdentifierFilter } from './IdentifierFilter'
import type { FilterState, FilterOption } from '../../types/filters'

interface FilterPanelProps {
  isOpen: boolean
  onToggle: () => void
  filters: FilterState
  onFilterChange: (updates: Partial<FilterState>) => void
  onClearAll: () => void
  activeCount: number
  brandOptions: FilterOption[]
  selectedBrands: string[]
  onBrandToggle: (slug: string) => void
  categoryOptions: FilterOption[]
  selectedCategories: string[]
  onCategoryToggle: (slug: string) => void
  supplierOptions: FilterOption[]
}

export const FilterPanel = memo(function FilterPanel({
  isOpen,
  onToggle,
  filters,
  onFilterChange,
  onClearAll,
  activeCount,
  brandOptions,
  selectedBrands,
  onBrandToggle,
  categoryOptions,
  selectedCategories,
  onCategoryToggle,
  supplierOptions,
}: FilterPanelProps) {
  if (!isOpen) {
    return <FilterPanelCollapsed activeCount={activeCount} onToggle={onToggle} />
  }

  return (
    <aside className="w-80 border-l border-brand-border glass-sidebar flex flex-col z-10 shrink-0">
      {/* Header */}
      <div className="px-4 py-3 border-b border-brand-border/60 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-brand-navy">Filtros</h2>
        <div className="flex items-center gap-2">
          {activeCount > 0 && (
            <button
              onClick={onClearAll}
              className="text-xs font-medium text-brand-primary hover:underline transition-colors"
            >
              Limpiar todo
            </button>
          )}
          <button
            onClick={onToggle}
            className="w-6 h-6 rounded-md flex items-center justify-center text-brand-text-muted hover:bg-brand-sky hover:text-brand-primary transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 scrollbar-thin">
        <SearchFilter value={filters.search} onFilterChange={onFilterChange} />

        <IdentifierFilter
          sku={filters.sku}
          ean={filters.ean}
          onFilterChange={onFilterChange}
        />

        {brandOptions.length > 0 && (
          <MultiSelectFilter
            title="Marca"
            options={brandOptions}
            selected={selectedBrands}
            onToggle={onBrandToggle}
          />
        )}

        {categoryOptions.length > 0 && (
          <MultiSelectFilter
            title="Categoria"
            options={categoryOptions}
            selected={selectedCategories}
            onToggle={onCategoryToggle}
          />
        )}

        {supplierOptions.length > 0 && (
          <PillSelectFilter
            title="Proveedor"
            options={supplierOptions}
            selected={typeof filters.supplier === 'string' ? filters.supplier : undefined}
            onSelect={(v) => onFilterChange({ supplier: v })}
          />
        )}

        <AvailabilityFilter filters={filters} onFilterChange={onFilterChange} />

        <PriceRangeFilter
          minPrice={filters.min_price}
          maxPrice={filters.max_price}
          onFilterChange={onFilterChange}
        />
      </div>
    </aside>
  )
})
