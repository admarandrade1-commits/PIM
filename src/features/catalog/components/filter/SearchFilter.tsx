import { memo, useCallback } from 'react'
import { Search } from 'lucide-react'
import { cn } from '@/shared/utils/utils'
import type { FilterState } from '../../types/filters'

const inputClass =
  'w-full px-3 py-2 bg-white border border-brand-border rounded-xl text-sm text-brand-text-main placeholder:text-brand-text-muted focus:ring-1 focus:ring-brand-primary focus:border-brand-primary outline-none transition-all'

interface SearchFilterProps {
  value: string | undefined
  onFilterChange: (updates: Partial<FilterState>) => void
}

export const SearchFilter = memo(function SearchFilter({
  value,
  onFilterChange,
}: SearchFilterProps) {
  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      onFilterChange({ search: e.target.value || undefined })
    },
    [onFilterChange],
  )

  return (
    <div className="space-y-3 border-b border-brand-border/60 pb-4">
      <label className="text-[10px] font-bold text-brand-text-main uppercase tracking-wider">
        Busqueda rapida
      </label>
      <div className="relative">
        <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-4 w-4 text-brand-text-muted" />
        </span>
        <input
          type="text"
          placeholder="Nombre, SKU o EAN..."
          value={value ?? ''}
          onChange={handleChange}
          className={cn(inputClass, 'pl-10')}
        />
      </div>
    </div>
  )
})
