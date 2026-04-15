import { AlertTriangle, ChevronRight, ImageIcon, Zap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { cn } from '@/shared/utils/utils';
import { Checkbox } from '@/shared/components/ui/checkbox';
import { Switch } from '@/shared/components/ui/switch';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/shared/components/ui/table';
import { StockBar } from './StockBar';
import { SupplierBadge } from './SupplierBadge';
import { EditablePrice } from './EditablePrice';
import { PricingMode, type ProductData } from '@/shared/types/product';

interface ProductTableProps {
  products: ProductData[];
  selectedIds: Set<string>;
  onSelectionChange: (ids: Set<string>) => void;
  onProductUpdate: (id: string, updates: Partial<ProductData>) => void;
}

export function ProductTable({
  products,
  selectedIds,
  onSelectionChange,
  onProductUpdate,
}: ProductTableProps) {
  const navigate = useNavigate();
  const allSelected = products.length > 0 && products.every((p) => selectedIds.has(p.id));
  const someSelected = products.some((p) => selectedIds.has(p.id)) && !allSelected;

  const handleSelectAll = () => {
    if (allSelected) {
      onSelectionChange(new Set());
    } else {
      onSelectionChange(new Set(products.map((p) => p.id)));
    }
  };

  const handleSelectOne = (id: string) => {
    const newSelection = new Set(selectedIds);
    if (newSelection.has(id)) {
      newSelection.delete(id);
    } else {
      newSelection.add(id);
    }
    onSelectionChange(newSelection);
  };

  const handleRowClick = (product: ProductData, e: React.MouseEvent) => {
    // Don't navigate if clicking on interactive elements
    const target = e.target as HTMLElement;
    if (
      target.closest('button') ||
      target.closest('input') ||
      target.closest('[role="checkbox"]') ||
      target.closest('[role="switch"]')
    ) {
      return;
    }
    navigate(`/productos/${product.id}`);
  };

  return (
    <Table className="table-fixed">
      <TableHeader>
        <TableRow className="bg-muted/30 hover:bg-muted/30">
          <TableHead className="w-10 px-2 py-2">
            <Checkbox
              checked={allSelected}
              ref={(el) => {
                if (el) {
                  (el as HTMLButtonElement).dataset.indeterminate = someSelected ? 'true' : 'false';
                }
              }}
              onCheckedChange={handleSelectAll}
            />
          </TableHead>
          <TableHead className="w-10 px-2 py-2" />
          <TableHead className="px-2 py-2 text-xs font-medium uppercase tracking-wider">Nombre</TableHead>
          <TableHead className="w-28 px-2 py-2 text-xs font-medium uppercase tracking-wider">Marca</TableHead>
          <TableHead className="w-28 px-2 py-2 text-xs font-medium uppercase tracking-wider">Proveedor</TableHead>
          <TableHead className="w-20 px-2 py-2 text-right text-xs font-medium uppercase tracking-wider">Coste</TableHead>
          <TableHead className="w-20 px-2 py-2 text-right text-xs font-medium uppercase tracking-wider">PVP</TableHead>
          <TableHead className="w-24 px-2 py-2 text-xs font-medium uppercase tracking-wider">Stock</TableHead>
          <TableHead className="w-16 px-2 py-2 text-center text-xs font-medium uppercase tracking-wider">Estado</TableHead>
          <TableHead className="w-8 px-2 py-2" />
        </TableRow>
      </TableHeader>
      <TableBody>
        {products.map((product) => (
          <TableRow
            key={product.id}
            onClick={(e) => handleRowClick(product, e)}
            className={cn(
              'cursor-pointer',
              selectedIds.has(product.id) && 'bg-primary/5'
            )}
          >
            <TableCell className="px-2 py-1.5">
              <Checkbox
                checked={selectedIds.has(product.id)}
                onCheckedChange={() => handleSelectOne(product.id)}
              />
            </TableCell>
            <TableCell className="px-2 py-1.5">
              <div className="w-8 h-8 rounded bg-muted flex items-center justify-center overflow-hidden">
                {product.thumbnail ? (
                  <img
                    src={product.thumbnail}
                    alt=""
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                      const parent = e.currentTarget.parentElement;
                      if (parent) parent.dataset.imgFailed = 'true';
                    }}
                  />
                ) : (
                  <ImageIcon className="w-4 h-4 text-muted-foreground/40" />
                )}
              </div>
            </TableCell>
            <TableCell className="px-2 py-1.5">
              <span className="text-sm font-medium text-foreground leading-tight block">{product.name}</span>
              <span className="font-data text-[10px] text-muted-foreground/70">{product.sku}</span>
            </TableCell>
            <TableCell className="px-2 py-1.5">
              <span className="text-xs text-muted-foreground truncate block">{product.brand}</span>
            </TableCell>
            <TableCell className="px-2 py-1.5">
              <SupplierBadge supplier={product.mainSupplier} />
            </TableCell>
            <TableCell className="px-2 py-1.5 text-right">
              <div className="flex items-center justify-end gap-1">
                {product.hasCompetitorLowerPrice && (
                  <AlertTriangle className="w-3.5 h-3.5 text-destructive shrink-0" />
                )}
                <EditablePrice
                  value={product.costPrice}
                  readOnly
                />
              </div>
            </TableCell>
            <TableCell className="px-2 py-1.5 text-right">
              <div className="flex items-center justify-end gap-1">
                {product.salePriceMode === PricingMode.Auto && (
                  <span
                    title="Precio calculado automáticamente"
                    className="flex items-center gap-0.5 text-[10px] font-medium text-blue-500 bg-blue-50 px-1 py-0.5 rounded shrink-0"
                  >
                    <Zap className="w-2.5 h-2.5" />
                    AUTO
                  </span>
                )}
                <EditablePrice
                  value={product.salePrice}
                  onChange={(value) => onProductUpdate(product.id, { salePrice: value })}
                />
              </div>
            </TableCell>
            <TableCell className="px-2 py-1.5">
              <StockBar stock={product.stock} level={product.stockLevel} />
            </TableCell>
            <TableCell className="px-2 py-1.5 text-center">
              <Switch
                checked={product.isActive}
                onCheckedChange={(checked) => onProductUpdate(product.id, { isActive: checked })}
              />
            </TableCell>
            <TableCell className="px-2 py-1.5">
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </TableCell>
          </TableRow>
        ))}
        {products.length === 0 && (
          <TableRow>
            <TableCell colSpan={10} className="py-16 text-center">
              <p className="text-sm text-muted-foreground">No se encontraron productos</p>
              <p className="text-xs text-muted-foreground mt-1">Intenta ajustar los filtros</p>
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
}
