import { cn } from '@/lib/utils';
import type { StockLevel } from '@/data/mockProducts';

interface StockBarProps {
  stock: number;
  level: StockLevel;
  maxStock?: number;
}

const levelColors: Record<StockLevel, string> = {
  high: 'bg-stock-high',
  medium: 'bg-stock-medium',
  low: 'bg-stock-low',
  none: 'bg-stock-none',
};

export function StockBar({ stock, level, maxStock = 200 }: StockBarProps) {
  const percentage = Math.min((stock / maxStock) * 100, 100);

  return (
    <div className="flex items-center gap-2 min-w-[80px]">
      <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
        <div
          className={cn('h-full rounded-full transition-all', levelColors[level])}
          style={{ width: `${percentage}%` }}
        />
      </div>
      <span className="font-data text-xs text-muted-foreground w-8 text-right">
        {stock}
      </span>
    </div>
  );
}
