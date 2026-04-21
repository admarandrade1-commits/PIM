import { memo, useMemo, useCallback } from 'react'
import { CollapsibleFilterSection } from '@/shared/components/CollapsibleFilterSection'
import { FilterPill } from '@/shared/components/FilterPill'
import type { FilterState } from '../../types/filters'

const ALL_AVAIL_OPTIONS = [
  { value: 'active', label: 'Solo activos' },
  { value: 'inactive', label: 'Solo inactivos' },
  { value: 'draft', label: 'Borradores' },
  { value: 'in_stock', label: 'Con stock' },
  { value: 'has_images', label: 'Con imagen' },
] as const

interface AvailabilityFilterProps {
  filters: FilterState
  onFilterChange: (updates: Partial<FilterState>) => void
}

export const AvailabilityFilter = memo(function AvailabilityFilter({
  filters,
  onFilterChange,
}: AvailabilityFilterProps) {
  const isSelected = useCallback(
    (value: string) => {
      if (value === 'in_stock') return filters.in_stock === true
      if (value === 'has_images') return filters.has_images === true
      return filters.status === value
    },
    [filters.in_stock, filters.has_images, filters.status],
  )

  const handleToggle = useCallback(
    (value: string) => {
      if (value === 'in_stock') {
        onFilterChange({ in_stock: filters.in_stock ? undefined : true })
      } else if (value === 'has_images') {
        onFilterChange({ has_images: filters.has_images ? undefined : true })
      } else {
        onFilterChange({
          status: filters.status === value ? undefined : (value as FilterState['status']),
        })
      }
    },
    [filters.in_stock, filters.has_images, filters.status, onFilterChange],
  )

  const selectedCount = useMemo(
    () => ALL_AVAIL_OPTIONS.filter((o) => isSelected(o.value)).length,
    [isSelected],
  )

  return (
    <CollapsibleFilterSection title="Disponibilidad" selectedCount={selectedCount}>
      <div className="flex flex-wrap gap-2 py-1">
        {ALL_AVAIL_OPTIONS.map((opt) => (
          <FilterPill
            key={opt.value}
            label={opt.label}
            isSelected={isSelected(opt.value)}
            onClick={() => handleToggle(opt.value)}
          />
        ))}
      </div>
    </CollapsibleFilterSection>
  )
})
