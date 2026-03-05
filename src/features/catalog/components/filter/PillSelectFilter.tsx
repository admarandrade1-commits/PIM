import { memo, useCallback } from 'react'
import { FilterPill } from '@/shared/components/FilterPill'
import type { FilterOption } from '../../types/filters'

interface PillSelectFilterProps {
  title: string
  options: FilterOption[]
  selected: string | undefined
  onSelect: (value: string | undefined) => void
}

export const PillSelectFilter = memo(function PillSelectFilter({
  title,
  options,
  selected,
  onSelect,
}: PillSelectFilterProps) {
  const handleDeselect = useCallback(() => onSelect(undefined), [onSelect])

  return (
    <div className="space-y-3">
      <label className="text-[10px] font-bold text-brand-text-main uppercase tracking-wider">
        {title}
      </label>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => (
          <FilterPill
            key={opt.value}
            label={opt.label}
            isSelected={opt.value === selected}
            onClick={opt.value === selected ? handleDeselect : () => onSelect(opt.value)}
          />
        ))}
      </div>
    </div>
  )
})
