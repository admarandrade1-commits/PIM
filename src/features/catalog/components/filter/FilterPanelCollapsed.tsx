import { memo } from 'react'
import { SlidersHorizontal } from 'lucide-react'

interface FilterPanelCollapsedProps {
  activeCount: number
  onToggle: () => void
}

export const FilterPanelCollapsed = memo(function FilterPanelCollapsed({
  activeCount,
  onToggle,
}: FilterPanelCollapsedProps) {
  return (
    <div className="flex flex-col items-center py-4 px-1.5 border-l border-brand-border bg-slate-50 shrink-0 gap-3">
      <button
        onClick={onToggle}
        className="w-8 h-8 rounded-md flex items-center justify-center text-brand-text-muted hover:bg-white hover:text-brand-primary hover:shadow-sm transition-all relative"
        title="Abrir filtros"
      >
        <SlidersHorizontal className="w-4 h-4" />
        {activeCount > 0 && (
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-brand-primary text-white text-[9px] font-bold rounded-full flex items-center justify-center">
            {activeCount}
          </span>
        )}
      </button>
    </div>
  )
})
