import type { StockLevel } from '@/types/products/product';

interface StockBarProps {
  stock: number;
  level: StockLevel;
  maxStock?: number;
}

const barColors: Record<StockLevel, string> = {
  high: 'bg-emerald-500',
  medium: 'bg-emerald-500',
  low: 'bg-orange-400',
  none: 'bg-slate-400',
};

function stockLabel(stock: number, level: StockLevel): { text: string; color: string } {
  if (level === 'none') return { text: 'Sin stock', color: 'text-slate-400' };
  if (level === 'low') return { text: `Stock bajo (${stock})`, color: 'text-orange-600' };
  return { text: `${stock} uds.`, color: 'text-slate-500' };
}

export function StockBar({ stock, level, maxStock = 200 }: StockBarProps) {
  const percentage = Math.min((stock / maxStock) * 100, 100);
  const { text, color } = stockLabel(stock, level);

  return (
    <div className="flex flex-col items-end gap-0.5 w-full">
      <div className="w-full h-1 bg-slate-100 rounded-full overflow-hidden">
        <div
          className={`h-full ${barColors[level]}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
      <span className={`text-[9px] font-medium ${color}`}>
        {text}
      </span>
    </div>
  );
}
