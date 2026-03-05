import { memo } from 'react'
import { X } from 'lucide-react'

interface FilterPillProps {
  label: string
  isSelected: boolean
  onClick: () => void
}

export const FilterPill = memo(function FilterPill({
  label,
  isSelected,
  onClick,
}: FilterPillProps) {
  if (isSelected) {
    return (
      <button
        onClick={onClick}
        className="inline-flex items-center gap-1 px-2.5 py-1 bg-brand-primary text-white text-xs font-semibold rounded-full shadow-sm hover:bg-brand-primary/80 transition-colors"
      >
        {label}
        <X className="w-3 h-3" />
      </button>
    )
  }

  return (
    <button
      onClick={onClick}
      className="px-3 py-1.5 bg-white border border-brand-border text-brand-text-main text-xs font-medium rounded-full hover:border-brand-primary hover:text-brand-primary transition-colors"
    >
      {label}
    </button>
  )
})
