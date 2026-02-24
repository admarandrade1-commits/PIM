import { useState } from 'react';
import { ChevronRight, X, Filter } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import type { ProductsParams } from '@/actions/products';

export type FilterState = Omit<ProductsParams, 'after_id' | 'per_page'>;

interface FilterPanelProps {
  isOpen: boolean;
  onToggle: () => void;
  filters: FilterState;
  onFilterChange: (updates: Partial<FilterState>) => void;
  onClearAll: () => void;
}

export function FilterPanel({
  isOpen,
  onToggle,
  filters,
  onFilterChange,
  onClearAll,
}: FilterPanelProps) {
  const [expanded, setExpanded] = useState<Set<string>>(
    new Set(['search', 'brand', 'category', 'supplier'])
  );

  const toggle = (section: string) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(section)) next.delete(section);
      else next.add(section);
      return next;
    });
  };

  const activeCount = Object.values(filters).filter(
    (v) => v !== undefined && v !== '' && v !== false
  ).length;

  if (!isOpen) {
    return (
      <Button
        variant="outline"
        size="sm"
        onClick={onToggle}
        className="fixed right-4 top-20 z-10"
      >
        <Filter className="w-4 h-4 mr-2" />
        Filtros
        {activeCount > 0 && (
          <span className="ml-2 px-1.5 py-0.5 bg-primary text-primary-foreground text-xs rounded-full">
            {activeCount}
          </span>
        )}
      </Button>
    );
  }

  return (
    <>
      <div className="w-64" />
      <aside className="w-64 border-l border-border bg-card flex flex-col h-full fixed right-0 top-0">
        <div className="flex items-center justify-between p-4 border-b border-border">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4" />
            <h3 className="font-semibold text-sm">Filtros</h3>
            {activeCount > 0 && (
              <span className="px-1.5 py-0.5 bg-primary text-primary-foreground text-xs rounded-full">
                {activeCount}
              </span>
            )}
          </div>
          <Button variant="ghost" size="icon" onClick={onToggle} className="h-8 w-8">
            <X className="w-4 h-4" />
          </Button>
        </div>

        {activeCount > 0 && (
          <div className="px-4 py-2 border-b border-border">
            <Button
              variant="ghost"
              size="sm"
              onClick={onClearAll}
              className="w-full text-destructive hover:text-destructive"
            >
              Limpiar todos los filtros
            </Button>
          </div>
        )}

        <div className="flex-1 overflow-y-auto p-4 space-y-1">
          <FilterSection title="Búsqueda" id="search" expanded={expanded} onToggle={toggle}>
            <Input
              placeholder="Nombre, SKU o EAN..."
              value={filters.search ?? ''}
              onChange={(e) => onFilterChange({ search: e.target.value || undefined })}
              className="h-8 text-sm"
            />
          </FilterSection>

          <FilterSection title="Marca" id="brand" expanded={expanded} onToggle={toggle}>
            <Input
              placeholder="samsung"
              value={filters.brand ?? ''}
              onChange={(e) => onFilterChange({ brand: e.target.value || undefined })}
              className="h-8 text-sm"
            />
          </FilterSection>

          <FilterSection title="Categoría" id="category" expanded={expanded} onToggle={toggle}>
            <Input
              placeholder="laptops"
              value={filters.category ?? ''}
              onChange={(e) => onFilterChange({ category: e.target.value || undefined })}
              className="h-8 text-sm"
            />
          </FilterSection>

          <FilterSection title="Proveedor" id="supplier" expanded={expanded} onToggle={toggle}>
            <Input
              placeholder="lamee"
              value={filters.supplier ?? ''}
              onChange={(e) => onFilterChange({ supplier: e.target.value || undefined })}
              className="h-8 text-sm"
            />
          </FilterSection>

          <FilterSection title="SKU" id="sku" expanded={expanded} onToggle={toggle}>
            <Input
              placeholder="SM-S928"
              value={filters.sku ?? ''}
              onChange={(e) => onFilterChange({ sku: e.target.value || undefined })}
              className="h-8 text-sm"
            />
          </FilterSection>

          <FilterSection title="EAN" id="ean" expanded={expanded} onToggle={toggle}>
            <Input
              placeholder="8806095373287"
              value={filters.ean ?? ''}
              onChange={(e) => onFilterChange({ ean: e.target.value || undefined })}
              className="h-8 text-sm"
            />
          </FilterSection>

          <FilterSection title="Estado" id="status" expanded={expanded} onToggle={toggle}>
            <Select
              value={filters.status ?? 'all'}
              onValueChange={(v) =>
                onFilterChange({ status: v === 'all' ? undefined : (v as FilterState['status']) })
              }
            >
              <SelectTrigger className="h-8 text-sm">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                <SelectItem value="active">Activo</SelectItem>
                <SelectItem value="inactive">Inactivo</SelectItem>
                <SelectItem value="draft">Borrador</SelectItem>
              </SelectContent>
            </Select>
          </FilterSection>

          <FilterSection title="Precio coste" id="price" expanded={expanded} onToggle={toggle}>
            <div className="flex gap-2">
              <Input
                type="number"
                placeholder="Mín."
                value={filters.min_price ?? ''}
                onChange={(e) =>
                  onFilterChange({ min_price: e.target.value ? Number(e.target.value) : undefined })
                }
                className="h-8 text-sm"
              />
              <Input
                type="number"
                placeholder="Máx."
                value={filters.max_price ?? ''}
                onChange={(e) =>
                  onFilterChange({ max_price: e.target.value ? Number(e.target.value) : undefined })
                }
                className="h-8 text-sm"
              />
            </div>
          </FilterSection>

          <div className="flex items-center gap-2 px-1 pt-3">
            <Checkbox
              id="in_stock"
              checked={filters.in_stock === true}
              onCheckedChange={(checked) =>
                onFilterChange({ in_stock: checked === true ? true : undefined })
              }
            />
            <Label htmlFor="in_stock" className="text-sm cursor-pointer">Solo con stock</Label>
          </div>
        </div>
      </aside>
    </>
  );
}

interface FilterSectionProps {
  id: string;
  title: string;
  expanded: Set<string>;
  onToggle: (id: string) => void;
  children: React.ReactNode;
}

function FilterSection({ id, title, expanded, onToggle, children }: FilterSectionProps) {
  const isExpanded = expanded.has(id);
  return (
    <div>
      <button
        onClick={() => onToggle(id)}
        className="flex items-center justify-between w-full py-2 text-sm font-medium hover:text-foreground text-foreground/80"
      >
        <div className="flex items-center gap-2">
          <ChevronRight
            className={cn('w-4 h-4 transition-transform', isExpanded && 'rotate-90')}
          />
          {title}
        </div>
      </button>
      {isExpanded && <div className="pb-3">{children}</div>}
    </div>
  );
}
