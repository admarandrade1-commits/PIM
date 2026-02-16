import { Home, Truck } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import type { Product } from '@/data/mockProducts';

interface MultiWarehouseStockProps {
  product: Product;
}

export function MultiWarehouseStock({ product }: MultiWarehouseStockProps) {
  const total = product.warehouseStock.own + product.warehouseStock.crossdocking;
  const ownPercent = total > 0 ? (product.warehouseStock.own / total) * 100 : 0;

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-semibold">Stock Multi-Almacén</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {/* Own warehouse */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-medium">
              <Home className="w-3.5 h-3.5 text-success" />
              Almacén Propio
            </div>
            <Badge variant="outline" className="text-[10px] border-success/40 text-success">
              Envío inmediato
            </Badge>
          </div>
          <div className="flex items-center gap-2">
            <Progress value={ownPercent} className="h-2 flex-1" />
            <span className="font-data text-xs font-semibold w-8 text-right">{product.warehouseStock.own}</span>
          </div>
          <p className="text-[10px] text-muted-foreground">Entrega estimada: 24-48h</p>
        </div>

        {/* Cross-docking */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-medium">
              <Truck className="w-3.5 h-3.5 text-warning" />
              Cross-docking
            </div>
            <Badge variant="outline" className="text-[10px] border-warning/40 text-warning">
              Pedido al proveedor
            </Badge>
          </div>
          <div className="flex items-center gap-2">
            <Progress value={100 - ownPercent} className="h-2 flex-1" />
            <span className="font-data text-xs font-semibold w-8 text-right">{product.warehouseStock.crossdocking}</span>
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
