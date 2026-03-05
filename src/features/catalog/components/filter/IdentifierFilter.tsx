import { memo, useCallback } from 'react'
import type { FilterState } from '../../types/filters'

const inputClass =
  'w-full px-3 py-2 bg-white border border-brand-border rounded-xl text-sm text-brand-text-main placeholder:text-brand-text-muted focus:ring-1 focus:ring-brand-primary focus:border-brand-primary outline-none transition-all'

interface IdentifierFilterProps {
  sku: string | undefined
  ean: string | undefined
  onFilterChange: (updates: Partial<FilterState>) => void
}

export const IdentifierFilter = memo(function IdentifierFilter({
  sku,
  ean,
  onFilterChange,
}: IdentifierFilterProps) {
  const handleSkuChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      onFilterChange({ sku: e.target.value || undefined })
    },
    [onFilterChange],
  )

  const handleEanChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      onFilterChange({ ean: e.target.value || undefined })
    },
    [onFilterChange],
  )

  return (
    <div className="space-y-3">
      <label className="text-[10px] font-bold text-brand-text-main uppercase tracking-wider">
        Identificadores
      </label>
      <div className="space-y-2">
        <input
          type="text"
          placeholder="SKU exacto"
          value={sku ?? ''}
          onChange={handleSkuChange}
          className={inputClass}
        />
        <input
          type="text"
          placeholder="EAN exacto"
          value={ean ?? ''}
          onChange={handleEanChange}
          className={inputClass}
        />
      </div>
    </div>
  )
})
