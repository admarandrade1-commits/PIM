import { cn } from '@/shared/utils/utils';

interface SupplierBadgeProps {
  supplier: string;
  className?: string;
}

const supplierStyles: Record<string, string> = {
  Ingram: 'bg-blue-50 text-blue-700 border-blue-100',
  TechData: 'bg-purple-50 text-purple-700 border-purple-100',
  VIP: 'bg-emerald-50 text-emerald-700 border-emerald-100',
};

export function SupplierBadge({ supplier, className }: SupplierBadgeProps) {
  return (
    <span
      className={cn(
        'px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wide border',
        supplierStyles[supplier] ?? 'bg-slate-50 text-slate-600 border-slate-200',
        className
      )}
    >
      {supplier}
    </span>
  );
}
