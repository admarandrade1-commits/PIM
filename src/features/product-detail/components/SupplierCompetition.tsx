import { Trophy, Truck, Package, DollarSign, ToggleLeft } from 'lucide-react';
import { cn } from '@/shared/utils/utils';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui/card';
import { Switch } from '@/shared/components/ui/switch';
import { Label } from '@/shared/components/ui/label';
import type { ProductData as Product } from '@/shared/types/product';

interface SupplierCompetitionProps {
  product: Product;
  manualOverride: boolean;
  selectedWinner: string;
  onManualOverrideChange: (value: boolean) => void;
  onWinnerChange: (supplier: string) => void;
}

export function SupplierCompetition({
  product,
  manualOverride,
  selectedWinner,
  onManualOverrideChange,
  onWinnerChange,
}: SupplierCompetitionProps) {
  const apiWinner = product.supplierPricing.find((sp) => sp.isWinner)?.supplier
    ?? product.supplierPricing[0]?.supplier
    ?? '';

  const currentWinner = manualOverride ? selectedWinner : apiWinner;

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <Trophy className="w-4 h-4 text-warning" />
            Competencia de Proveedores
          </CardTitle>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {product.supplierPricing.map((sp) => {
          const isWinner = sp.supplier === currentWinner;
          return (
            <div
              key={sp.supplier}
              onClick={() => {
                if (manualOverride) onWinnerChange(sp.supplier);
              }}
              className={cn(
                'rounded-lg border p-3 transition-all',
                isWinner
                  ? 'border-success bg-success/5 ring-1 ring-success/40'
                  : 'border-border bg-card hover:bg-accent/30',
                manualOverride && 'cursor-pointer'
              )}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold">{sp.supplier}</span>
                {isWinner && (
                  <span className="flex items-center gap-1 text-[10px] font-bold text-success uppercase tracking-wider">
                    <Trophy className="w-3 h-3" />
                    Ganador
                  </span>
                )}
              </div>
              <div className="grid grid-cols-3 gap-2 text-xs">
                <div>
                  <div className="flex items-center gap-1 text-muted-foreground mb-0.5">
                    <DollarSign className="w-3 h-3" />
                    Coste
                  </div>
                  <span className="font-data font-semibold">
                    {sp.cost.toFixed(2)}€
                  </span>
                </div>
                <div>
                  <div className="flex items-center gap-1 text-muted-foreground mb-0.5">
                    <Package className="w-3 h-3" />
                    Stock
                  </div>
                  <span
                    className={cn(
                      'font-data font-semibold',
                      sp.stock === 0 && 'text-destructive'
                    )}
                  >
                    {sp.stock}
                  </span>
                </div>
                <div>
                  <div className="flex items-center gap-1 text-muted-foreground mb-0.5">
                    <Truck className="w-3 h-3" />
                    Entrega
                  </div>
                  <span className="font-data font-semibold">
                    {sp.deliveryDays != null ? `${sp.deliveryDays}d` : '—'}
                  </span>
                </div>
              </div>
            </div>
          );
        })}

        {/* Manual Override Toggle */}
        <div className="flex items-center justify-between pt-2 border-t border-border">
          <Label
            htmlFor="manual-override"
            className="text-xs text-muted-foreground flex items-center gap-1.5 cursor-pointer"
          >
            <ToggleLeft className="w-3.5 h-3.5" />
            Override manual
          </Label>
          <Switch
            id="manual-override"
            checked={manualOverride}
            onCheckedChange={onManualOverrideChange}
          />
        </div>
      </CardContent>
    </Card>
  );
}
