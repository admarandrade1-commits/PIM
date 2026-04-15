import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui/card';
import { Slider } from '@/shared/components/ui/slider';
import { Label } from '@/shared/components/ui/label';
import { cn } from '@/shared/utils/utils';
import type { ProductData as Product } from '@/shared/types/product';

interface RealMarginCalculatorProps {
  product: Product;
}

export function RealMarginCalculator({ product }: RealMarginCalculatorProps) {
  const [logisticsPercent, setLogisticsPercent] = useState(() => {
    const saved = localStorage.getItem('pim.marginCalc.logistics');
    return saved !== null ? parseFloat(saved) : 4;
  });
  const [handlingPercent, setHandlingPercent] = useState(() => {
    const saved = localStorage.getItem('pim.marginCalc.handling');
    return saved !== null ? parseFloat(saved) : 2;
  });

  const logisticsCost = product.costPrice * (logisticsPercent / 100);
  const handlingCost = product.costPrice * (handlingPercent / 100);
  const totalCost = product.costPrice + logisticsCost + handlingCost;
  const netMargin = product.salePrice - totalCost;
  const netMarginPercent = (netMargin / product.salePrice) * 100;

  const marginColor = netMarginPercent >= 15
    ? 'text-success'
    : netMarginPercent >= 5
      ? 'text-warning'
      : 'text-destructive';

  const marginBg = netMarginPercent >= 15
    ? 'bg-success/10 border-success/30'
    : netMarginPercent >= 5
      ? 'bg-warning/10 border-warning/30'
      : 'bg-destructive/10 border-destructive/30';
console.log(product.price);
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-semibold">Margen Real</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="space-y-1 text-xs">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Precio Venta</span>
            <span className="font-data font-semibold">{product.salePrice.toFixed(2)}€</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Coste Proveedor</span>
            <span className="font-data">−{product.costPrice.toFixed(2)}€</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Logística ({logisticsPercent}%)</span>
            <span className="font-data">−{logisticsCost.toFixed(2)}€</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Manipulación ({handlingPercent}%)</span>
            <span className="font-data">−{handlingCost.toFixed(2)}€</span>
          </div>
        </div>

        <div className={cn('rounded-md border p-2', marginBg)}>
          <div className="flex justify-between items-center">
            <span className="text-xs font-semibold">Margen Neto</span>
            <div className="text-right">
              <span className={cn('font-data font-bold text-sm', marginColor)}>
                {netMargin.toFixed(2)}€
              </span>
              <span className={cn('font-data text-xs ml-1', marginColor)}>
                ({netMarginPercent.toFixed(1)}%)
              </span>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <div>
            <Label className="text-[10px] text-muted-foreground">Logística: {logisticsPercent}%</Label>
            <Slider value={[logisticsPercent]} onValueChange={([v]) => { setLogisticsPercent(v); localStorage.setItem('pim.marginCalc.logistics', String(v)); }} min={0} max={30} step={0.5} className="mt-1" />
          </div>
          <div>
            <Label className="text-[10px] text-muted-foreground">Manipulación: {handlingPercent}%</Label>
            <Slider value={[handlingPercent]} onValueChange={([v]) => { setHandlingPercent(v); localStorage.setItem('pim.marginCalc.handling', String(v)); }} min={0} max={20} step={0.5} className="mt-1" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
