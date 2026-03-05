import { memo } from 'react'
import { Plus, Download, Clock } from 'lucide-react'
import { toast } from 'sonner'

interface CatalogHeaderProps {
  total: number | undefined
}

export const CatalogHeader = memo(function CatalogHeader({ total }: CatalogHeaderProps) {
  return (
    <header className="h-16 border-b border-brand-border flex items-center justify-between px-8 bg-white/80 backdrop-blur-md sticky top-0 z-20 shrink-0">
      <div className="flex items-center gap-4">
        <h1 className="text-xl font-bold text-brand-navy">Catalogo Maestro</h1>
        {total != null && (
          <span className="px-2 py-0.5 bg-brand-sky text-brand-primary text-xs font-semibold rounded-full border border-blue-200">
            {total.toLocaleString('es-ES')} productos
          </span>
        )}
      </div>
      <div className="flex items-center gap-6">
        <div className="flex items-center text-xs text-brand-text-muted gap-1.5">
          <Clock className="w-3.5 h-3.5" />
          <span>Sincronizado hace 2 min</span>
        </div>
        <button
          onClick={() => toast.info('Exportar (proximamente)')}
          className="px-4 py-2 rounded-lg text-sm font-semibold border border-brand-border text-brand-text-muted hover:bg-brand-sky hover:text-brand-primary transition-all flex items-center gap-2"
        >
          <Download className="w-4 h-4" />
          Exportar
        </button>
        <button className="bg-brand-primary hover:bg-brand-navy text-white px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 transition-all shadow-md shadow-blue-200">
          <Plus className="w-4 h-4" />
          Nuevo Producto
        </button>
      </div>
    </header>
  )
})
