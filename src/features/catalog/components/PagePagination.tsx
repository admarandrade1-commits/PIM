import { ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';
import { cn } from '@/shared/utils/utils';
import { memo, useMemo } from 'react';

interface PagePaginationProps {
  page: number;
  totalPages: number;
  isFetching: boolean;
  onPageChange: (page: number) => void;
  className?: string;
}

export const PagePagination = memo(function PagePagination({
  page,
  totalPages,
  isFetching,
  onPageChange,
  className,
}: PagePaginationProps) {
  // Solo renderizar si hay contenido que paginar
  
  // Memorizamos el cálculo de la ventana para evitar cálculos inútiles
  const pages = useMemo(() => {
    const size = Math.min(5, totalPages);
    const start = Math.min(Math.max(page - 2, 1), totalPages - size + 1);
    return Array.from({ length: size }, (_, i) => start + i);
  }, [page, totalPages]);
  
  if (totalPages <= 1) return null;
  return (
    <footer
      className={cn(
        'p-4 border-t border-brand-border bg-slate-50 flex items-center justify-between shrink-0',
        className,
      )}
    >
      {/* Información de estado - Uso de tabular-nums para evitar saltos de texto */}
      <div className="text-sm text-brand-text-muted tabular-nums">
        Página <span className="font-bold text-brand-navy">{page}</span> de{' '}
        <span className="font-bold text-brand-navy">{totalPages}</span>
      </div>

      {/* Controles de Navegación */}
      <div className="flex items-center gap-1">
        {/* Botón Anterior */}
        <button
          onClick={() => onPageChange(page - 1)}
          disabled={page <= 1 || isFetching}
          aria-label="Anterior"
          className="p-2 text-brand-text-muted hover:text-brand-primary disabled:opacity-20 disabled:pointer-events-none cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Números de Página */}
        {pages.map((p) => {
          const isActive = p === page;
          return (
            <button
              key={p}
              onClick={() => !isActive && onPageChange(p)}
              disabled={isFetching && !isActive}
              aria-label={`Página ${p}`}
              aria-current={isActive ? 'page' : undefined}
              className={cn(
                'w-8 h-8 rounded-md text-sm font-medium flex items-center justify-center tabular-nums',
                isActive
                  ? 'bg-brand-primary text-white' 
                  : 'text-brand-text-muted hover:bg-slate-200 active:bg-slate-300',
                isFetching && !isActive && 'opacity-40 cursor-not-allowed',
              )}
            >
              {isActive && isFetching ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                p
              )}
            </button>
          );
        })}

        {/* Botón Siguiente */}
        <button
          onClick={() => onPageChange(page + 1)}
          disabled={page >= totalPages || isFetching}
          aria-label="Siguiente"
          className="p-2 text-brand-text-muted hover:text-brand-primary disabled:opacity-20 disabled:pointer-events-none cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </footer>
  );
});