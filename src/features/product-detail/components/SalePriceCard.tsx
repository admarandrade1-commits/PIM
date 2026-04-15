import { useState } from 'react';
import { Zap, Pencil, RotateCcw } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui/card';
import { Button } from '@/shared/components/ui/button';
import { Input } from '@/shared/components/ui/input';
import { useUpdateProduct, useResetSalePrice } from '@/shared/hooks/api/useUpdateProduct';
import { PricingMode, type ProductData } from '@/shared/types/product';

interface SalePriceCardProps {
  product: ProductData;
}

export function SalePriceCard({ product }: SalePriceCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(product.salePrice.toFixed(2));

  const { mutate: updateProduct, isPending: isSaving } = useUpdateProduct();
  const { mutate: resetSalePrice, isPending: isResetting } = useResetSalePrice();

  const isAuto = product.salePriceMode === PricingMode.Auto;
  const margin = product.costPrice > 0
    ? ((product.salePrice - product.costPrice) / product.costPrice) * 100
    : 0;

  const handleSave = () => {
    const numValue = parseFloat(editValue);
    if (!isNaN(numValue) && numValue >= 0) {
      updateProduct({ id: product.id, payload: { sale_price: numValue } });
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSave();
    if (e.key === 'Escape') {
      setEditValue(product.salePrice.toFixed(2));
      setIsEditing(false);
    }
  };

  const handleReset = () => {
    resetSalePrice(product.id);
  };

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-semibold">Precio de venta</CardTitle>
          {isAuto ? (
            <span className="flex items-center gap-1 text-[11px] font-medium text-blue-500 bg-blue-50 px-2 py-0.5 rounded-full">
              <Zap className="w-3 h-3" />
              Automático
            </span>
          ) : (
            <span className="text-[11px] font-medium text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">
              Manual
            </span>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          {isEditing ? (
            <Input
              autoFocus
              type="number"
              min="0"
              step="0.01"
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
              onBlur={handleSave}
              onKeyDown={handleKeyDown}
              className="h-8 text-lg font-semibold w-32"
            />
          ) : (
            <span className="text-2xl font-bold tabular-nums">
              {product.salePrice.toFixed(2)} €
            </span>
          )}
          {!isEditing && (
            <Button
              variant="ghost"
              size="sm"
              className="h-7 w-7 p-0 text-muted-foreground"
              onClick={() => {
                setEditValue(product.salePrice.toFixed(2));
                setIsEditing(true);
              }}
              disabled={isSaving}
            >
              <Pencil className="w-3.5 h-3.5" />
            </Button>
          )}
        </div>

        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>Coste: {product.costPrice.toFixed(2)} €</span>
          <span className={margin >= 10 ? 'text-green-600 font-medium' : 'text-amber-600 font-medium'}>
            {margin.toFixed(1)} % margen
          </span>
        </div>

        {!isAuto && (
          <Button
            variant="outline"
            size="sm"
            className="w-full h-7 text-xs gap-1.5"
            onClick={handleReset}
            disabled={isResetting}
          >
            <RotateCcw className="w-3 h-3" />
            Restablecer precio automático
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
