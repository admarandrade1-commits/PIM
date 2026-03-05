import { memo, useCallback } from 'react'
import type { FilterState } from '../../types/filters'

interface PriceRangeFilterProps {
  minPrice: number | undefined
  maxPrice: number | undefined
  onFilterChange: (updates: Partial<FilterState>) => void
}

export const PriceRangeFilter = memo(function PriceRangeFilter({
  minPrice,
  maxPrice,
  onFilterChange,
}: PriceRangeFilterProps) {
  const handleMinChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      onFilterChange({ min_price: e.target.value ? Number(e.target.value) : undefined })
    },
    [onFilterChange],
  )

  const handleMaxChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      onFilterChange({ max_price: e.target.value ? Number(e.target.value) : undefined })
    },
    [onFilterChange],
  )

  const inputClass =
    'w-full pl-6 pr-2 py-2 bg-white border border-brand-border rounded-lg text-sm focus:ring-1 focus:ring-brand-primary focus:border-brand-primary outline-none'

  return (
    <div className="space-y-3 border-b border-brand-border/60 pb-4">
      <label className="text-[10px] font-bold text-brand-text-main uppercase tracking-wider">
        Rango de precio
      </label>
      <div className="flex items-center gap-3">
        <div className="flex-1 relative">
          <span className="absolute inset-y-0 left-0 pl-2.5 flex items-center text-brand-text-muted text-sm">
            &euro;
          </span>
          <input
            type="number"
            placeholder="Min"
            value={minPrice ?? ''}
            onChange={handleMinChange}
            className={inputClass}
          />
        </div>
        <span className="text-brand-text-muted">&ndash;</span>
        <div className="flex-1 relative">
          <span className="absolute inset-y-0 left-0 pl-2.5 flex items-center text-brand-text-muted text-sm">
            &euro;
          </span>
          <input
            type="number"
            placeholder="Max"
            value={maxPrice ?? ''}
            onChange={handleMaxChange}
            className={inputClass}
          />
        </div>
      </div>
    </div>
  )
})
