import { Package, Barcode, Tag } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui/card';
import { Separator } from '@/shared/components/ui/separator';
import type { ProductData as Product } from '@/shared/types/product';

interface ProductIdentityProps {
  product: Product;
}

export function ProductIdentity({ product }: ProductIdentityProps) {
  return (
    <div className="space-y-4">
      {/* Identity Card */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-semibold">Identidad</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-md bg-muted flex items-center justify-center shrink-0">
              <Package className="w-5 h-5 text-muted-foreground" />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-muted-foreground">Marca</p>
              <p className="text-sm font-semibold">{product.brand}</p>
            </div>
          </div>

          <Separator />

          <div className="space-y-2.5">
            <div className="flex items-center gap-2">
              <Tag className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">SKU</p>
                <p className="font-data text-sm">{product.sku}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Barcode className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">EAN</p>
                <p className="font-data text-sm">{product.ean}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {product.specs.length > 0 && (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-semibold">
              Especificaciones
            </CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="space-y-2">
              {Object.entries(product.specs).map(([key, value]) => (
                <div key={key} className="flex justify-between items-baseline gap-2">
                  <dt className="text-xs text-muted-foreground shrink-0">{key}</dt>
                  <dd className="text-sm font-medium text-right">{value}</dd>
                </div>
              ))}
            </dl>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
