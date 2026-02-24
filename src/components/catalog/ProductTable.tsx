import { useState } from 'react';
import { AlertTriangle, ChevronRight, ImageIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { Checkbox } from '@/components/ui/checkbox';
import { Switch } from '@/components/ui/switch';
import { StockBar } from './StockBar';
import { SupplierBadge } from './SupplierBadge';
import { EditablePrice } from './EditablePrice';
import type { Product } from '@/types/product';

interface ProductTableProps {
  products: Product[];
  selectedIds: Set<string>;
  onSelectionChange: (ids: Set<string>) => void;
  onProductUpdate: (id: string, updates: Partial<Product>) => void;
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

  const handleRowClick = (product: Product, e: React.MouseEvent) => {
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
    <div className="overflow-x-auto">
      <table className="w-full table-compact">
        <thead>
          <tr className="border-b border-border bg-muted/30">
            <th className="w-10 px-2 py-2 text-left">
              <Checkbox
                checked={allSelected}
                ref={(el) => {
                  if (el) {
                    (el as HTMLButtonElement).dataset.indeterminate = someSelected ? 'true' : 'false';
                  }
                }}
                onCheckedChange={handleSelectAll}
              />
            </th>
            <th className="w-12 px-2 py-2"></th>
            <th className="px-2 py-2 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
              SKU
            </th>
            <th className="px-2 py-2 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider min-w-62.5">
              Nombre
            </th>
            <th className="px-2 py-2 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Marca
            </th>
            <th className="px-2 py-2 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Proveedor
            </th>
            <th className="px-2 py-2 text-right text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Coste
            </th>
            <th className="px-2 py-2 text-right text-xs font-medium text-muted-foreground uppercase tracking-wider">
              PVP
            </th>
            <th className="px-2 py-2 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider min-w-25">
              Stock
            </th>
            <th className="px-2 py-2 text-center text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Estado
            </th>
            <th className="w-8"></th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {products.map((product) => (
            <tr
              key={product.id}
              onClick={(e) => handleRowClick(product, e)}
              className={cn(
                'hover:bg-muted/30 cursor-pointer transition-colors',
                selectedIds.has(product.id) && 'bg-primary/5'
              )}
            >
              <td className="px-2 py-1.5">
                <Checkbox
                  checked={selectedIds.has(product.id)}
                  onCheckedChange={() => handleSelectOne(product.id)}
                />
              </td>
              <td className="px-2 py-1.5">
                <div className="w-8 h-8 rounded bg-muted flex items-center justify-center overflow-hidden">
                  {product.thumbnail ? (
                    <img
                      src={product.thumbnail}
                      alt=""
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                        const parent = e.currentTarget.parentElement;
                        if (parent) {
                          parent.dataset.imgFailed = 'true';
                        }
                      }}
                    />
                  ) : (
                    <ImageIcon className="w-4 h-4 text-muted-foreground/40" />
                  )}
                </div>
              </td>
              <td className="px-2 py-1.5">
                <span className="font-data text-xs text-muted-foreground">
                  {product.sku}
                </span>
              </td>
              <td className="px-2 py-1.5">
                <span className="text-sm font-medium line-clamp-1">{product.name}</span>
              </td>
              <td className="px-2 py-1.5">
                <span className="text-xs text-muted-foreground">{product.brand}</span>
              </td>
              <td className="px-2 py-1.5">
                <SupplierBadge supplier={product.mainSupplier} />
              </td>
              <td className="px-2 py-1.5 text-right">
                <div className="flex items-center justify-end gap-1">
                  {product.hasCompetitorLowerPrice && (
                    <AlertTriangle className="w-3.5 h-3.5 text-destructive shrink-0" />
                  )}
                  <EditablePrice
                    value={product.costPrice}
                    onChange={(value) =>
                      onProductUpdate(product.id, { costPrice: value })
                    }
                  />
                </div>
              </td>
              <td className="px-2 py-1.5 text-right">
                <EditablePrice
                  value={product.salePrice}
                  onChange={(value) =>
                    onProductUpdate(product.id, { salePrice: value })
                  }
                />
              </td>
              <td className="px-2 py-1.5">
                <StockBar stock={product.stock} level={product.stockLevel} />
              </td>
              <td className="px-2 py-1.5 text-center">
                <Switch
                  checked={product.isActive}
                  onCheckedChange={(checked) =>
                    onProductUpdate(product.id, { isActive: checked })
                  }
                />
              </td>
              <td className="px-2 py-1.5">
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {products.length === 0 && (
        <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
          <p className="text-sm">No se encontraron productos</p>
          <p className="text-xs mt-1">Intenta ajustar los filtros</p>
        </div>
      )}
    </div>
  );
}
