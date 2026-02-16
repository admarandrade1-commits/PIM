import { cn } from '@/lib/utils';
import type { Supplier } from '@/data/mockProducts';

interface SupplierBadgeProps {
  supplier: Supplier;
  className?: string;
}

const supplierStyles: Record<Supplier, string> = {
  Ingram: 'bg-supplier-ingram/20 text-supplier-ingram border-supplier-ingram/30',
  TechData: 'bg-supplier-techdata/20 text-supplier-techdata border-supplier-techdata/30',
  VIP: 'bg-supplier-vip/20 text-supplier-vip border-supplier-vip/30',
};

export function SupplierBadge({ supplier, className }: SupplierBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border',
        supplierStyles[supplier],
        className
      )}
    >
      {supplier}
    </span>
  );
}
