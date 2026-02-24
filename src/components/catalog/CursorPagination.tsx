import { ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CursorPaginationProps {
  page: number;
  hasMore: boolean;
  isFetching: boolean;
  onPrev: () => void;
  onNext: () => void;
  className?: string;
}

export function CursorPagination({
  page,
  hasMore,
  isFetching,
  onPrev,
  onNext,
  className,
}: CursorPaginationProps) {
  const isFirst = page === 0;

  return (
    <div
      className={cn(
        'fixed bottom-4 left-1/2 -translate-x-1/2 z-20',
        'flex items-center gap-1',
        'rounded-full border border-border bg-blue-500/95 shadow-lg px-1 py-1',
        'backdrop-blur supports-backdrop-filter:bg-background/90',
        className,
      )}
    >
      <button
        onClick={onPrev}
        disabled={isFirst || isFetching}
        aria-label="Página anterior"
        className={cn(
          'flex items-center justify-center w-8 h-8 rounded-full transition-colors',
          'text-muted-foreground hover:text-foreground hover:bg-muted',
          'disabled:opacity-30 disabled:pointer-events-none',
        )}
      >
        <ChevronLeft className="w-4 h-4" />
      </button>

      <span className="min-w-32 text-center text-xs font-medium text-muted-foreground select-none px-1">
        {isFetching ? (
          <Loader2 className="w-3.5 h-3.5 animate-spin mx-auto" />
        ) : (
          `Página ${page + 1}`
        )}
      </span>

      <button
        onClick={onNext}
        disabled={!hasMore || isFetching}
        aria-label="Página siguiente"
        className={cn(
          'flex items-center justify-center w-8 h-8 rounded-full transition-colors',
          'text-muted-foreground hover:text-foreground hover:bg-muted',
          'disabled:opacity-30 disabled:pointer-events-none',
        )}
      >
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
}
