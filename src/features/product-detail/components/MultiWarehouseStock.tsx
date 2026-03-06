import { Home, Truck } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui/card';
import { Badge } from '@/shared/components/ui/badge';
import { Progress } from '@/shared/components/ui/progress';
import type { ProductData as Product } from '@/shared/types/product';

interface MultiWarehouseStockProps {
  product: Product;
}

export function MultiWarehouseStock({ product }: MultiWarehouseStockProps) {
  const winner = product.supplierPricing.find((sp) => sp.isWinner);
  const winnerStock = winner?.stock ?? 0;
  const othersStock = product.supplierPricing
    .filter((sp) => !sp.isWinner)
    .reduce((acc, sp) => acc + sp.stock, 0);
  const total = winnerStock + othersStock;
  const winnerPercent = total > 0 ? (winnerStock / total) * 100 : 0;

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-semibold">Stock Multi-Almacén</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {/* Winner supplier stock */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-medium">
              <Home className="w-3.5 h-3.5 text-success" />
              {winner ? `Proveedor activo (${winner.supplier})` : 'Proveedor activo'}
            </div>
            <Badge variant="outline" className="text-[10px] border-success/40 text-success">
              Envío inmediato
            </Badge>
          </div>
          <div className="flex items-center gap-2">
            <Progress value={winnerPercent} className="h-2 flex-1" />
            <span className="font-data text-xs font-semibold w-8 text-right">{winnerStock}</span>
          </div>
          <p className="text-[10px] text-muted-foreground">
            {winner?.deliveryDays != null ? `Entrega estimada: ${winner.deliveryDays}d` : 'Entrega estimada: —'}
          </p>
        </div>

        {/* Other suppliers stock */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-medium">
              <Truck className="w-3.5 h-3.5 text-warning" />
              Otros proveedores
            </div>
            <Badge variant="outline" className="text-[10px] border-warning/40 text-warning">
              Pedido al proveedor
            </Badge>
          </div>
          <div className="flex items-center gap-2">
            <Progress value={100 - winnerPercent} className="h-2 flex-1" />
            <span className="font-data text-xs font-semibold w-8 text-right">{othersStock}</span>
          </div>
          <p className="text-[10px] text-muted-foreground">Entrega estimada: 3-7 días laborables</p>
        </div>

        {/* Total */}
        <div className="border-t border-border pt-2 flex justify-between text-xs">
          <span className="text-muted-foreground">Stock Total</span>
          <span className="font-data font-bold">{total} uds</span>
        </div>
      </CardContent>
    </Card>
  );
}
