import { useState } from 'react'
import { ChevronDown, ChevronRight } from 'lucide-react'

interface CollapsibleFilterSectionProps {
  title: string
  selectedCount: number
  defaultOpen?: boolean
  children: React.ReactNode
}

export function CollapsibleFilterSection({
  title,
  selectedCount,
  defaultOpen = true,
  children,
}: CollapsibleFilterSectionProps) {
  const [open, setOpen] = useState(defaultOpen)

  return (
    <div className="space-y-2 border-b border-brand-border/60 pb-4">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between group"
      >
        <span className="text-[10px] font-bold text-brand-text-main uppercase tracking-wider">
          {title}
          {selectedCount > 0 && (
            <span className="ml-2 px-1.5 py-0.5 bg-brand-primary text-white text-[9px] font-bold rounded-full">
              {selectedCount}
            </span>
          )}
        </span>
        {open ? (
          <ChevronDown className="w-3.5 h-3.5 text-brand-text-muted group-hover:text-brand-primary transition-colors" />
        ) : (
          <ChevronRight className="w-3.5 h-3.5 text-brand-text-muted group-hover:text-brand-primary transition-colors" />
        )}
      </button>

      {open && children}
    </div>
  )
}
