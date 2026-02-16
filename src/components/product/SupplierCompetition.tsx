import { useState } from 'react';
import { Trophy, Truck, Package, DollarSign, ToggleLeft } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import type { Product, SupplierPricing, Supplier } from '@/data/mockProducts';

interface SupplierCompetitionProps {
  product: Product;
}

function findWinner(suppliers: SupplierPricing[]): Supplier {
  const available = suppliers.filter((s) => s.stock > 0);
  if (available.length === 0) return suppliers[0].supplier;
  return available.sort((a, b) => a.cost - b.cost)[0].supplier;
}

function ReliabilityLight({ onTimePercent }: { onTimePercent: number }) {
  const color = onTimePercent >= 95
    ? 'bg-success'
    : onTimePercent >= 85
      ? 'bg-warning'
      : 'bg-destructive';
  return <div className={cn('w-2.5 h-2.5 rounded-full shrink-0', color)} />;
}

export function SupplierCompetition({ product }: SupplierCompetitionProps) {
  const autoWinner = findWinner(product.supplierPricing);
  const [manualOverride, setManualOverride] = useState(false);
  const [selectedWinner, setSelectedWinner] = useState<Supplier>(autoWinner);

  const currentWinner = manualOverride ? selectedWinner : autoWinner;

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
                if (manualOverride) setSelectedWinner(sp.supplier);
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
                <div className="flex items-center gap-2">
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <div className="cursor-help">
                        <ReliabilityLight onTimePercent={sp.reliability.onTimePercent} />
                      </div>
                    </TooltipTrigger>
                    <TooltipContent side="top" className="text-xs space-y-1">
                      <p><strong>Fiabilidad de {sp.supplier}</strong></p>
                      <p>A tiempo: {sp.reliability.onTimePercent}%</p>
                      <p>Incidencias: {sp.reliability.incidentRate}%</p>
                      <p>Valoración: {sp.reliability.rating}/5</p>
                    </TooltipContent>
                  </Tooltip>
                  <span className="text-sm font-semibold">{sp.supplier}</span>
                </div>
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
                    {sp.deliveryDays}d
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
            onCheckedChange={setManualOverride}
          />
        </div>
      </CardContent>
    </Card>
  );
}
