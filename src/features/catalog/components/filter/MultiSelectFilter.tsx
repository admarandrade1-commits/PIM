import { memo, useState, useMemo, useCallback } from 'react'
import { Search, X } from 'lucide-react'
import { CollapsibleFilterSection } from '@/shared/components/CollapsibleFilterSection'
import { FilterPill } from '@/shared/components/FilterPill'
import type { FilterOption } from '../../types/filters'

interface MultiSelectFilterProps {
  title: string
  options: FilterOption[]
  selected: string[]
  onToggle: (value: string) => void
}

export const MultiSelectFilter = memo(function MultiSelectFilter({
  title,
  options,
  selected,
  onToggle,
}: MultiSelectFilterProps) {
  const [search, setSearch] = useState('')

  const labelByValue = useMemo(
    () => new Map(options.map((o) => [o.value, o.label])),
    [options],
  )

  const getLabel = useCallback(
    (value: string) => labelByValue.get(value) ?? value,
    [labelByValue],
  )

  const lowerSearch = search.toLowerCase()

  const filteredSelected = useMemo(
    () => selected.filter((s) => getLabel(s).toLowerCase().includes(lowerSearch)),
    [selected, getLabel, lowerSearch],
  )

  const filteredUnselected = useMemo(
    () =>
      options.filter(
        (opt) => !selected.includes(opt.value) && opt.label.toLowerCase().includes(lowerSearch),
      ),
    [options, selected, lowerSearch],
  )

  const handleClearSearch = useCallback(() => setSearch(''), [])

  const hasResults = filteredSelected.length > 0 || filteredUnselected.length > 0

  return (
    <CollapsibleFilterSection title={title} selectedCount={selected.length}>
      <div className="space-y-2">
        {/* Buscador interno */}
        <div className="relative">
          <span className="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none">
            <Search className="w-3.5 h-3.5 text-brand-text-muted" />
          </span>
          <input
            type="text"
            placeholder={`Buscar ${title.toLowerCase()}...`}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 bg-white border border-brand-border rounded-lg text-xs text-brand-text-main placeholder:text-brand-text-muted focus:ring-1 focus:ring-brand-primary focus:border-brand-primary outline-none"
          />
          {search && (
            <button
              onClick={handleClearSearch}
              className="absolute inset-y-0 right-0 pr-2.5 flex items-center text-brand-text-muted hover:text-brand-text-main"
            >
              <X className="w-3 h-3" />
            </button>
          )}
        </div>

        {/* Pills scrollables */}
        <div className="max-h-44 overflow-y-auto scrollbar-thin">
          {!hasResults && (
            <p className="text-xs text-brand-text-muted py-2 text-center">Sin resultados</p>
          )}
          <div className="flex flex-wrap gap-2 py-1">
            {filteredSelected.map((val) => (
              <FilterPill
                key={val}
                label={getLabel(val)}
                isSelected
                onClick={() => onToggle(val)}
              />
            ))}
            {filteredUnselected.map((opt) => (
              <FilterPill
                key={opt.value}
                label={opt.label}
                isSelected={false}
                onClick={() => onToggle(opt.value)}
              />
            ))}
          </div>
        </div>
      </div>
    </CollapsibleFilterSection>
  )
})
