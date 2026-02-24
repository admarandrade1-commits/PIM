import { useState } from 'react';
import { Plus, Loader2 } from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { ProductTable } from '@/components/catalog/ProductTable';
import { FilterPanel } from '@/components/catalog/FilterPanel';
import { ExportDialog } from '@/components/catalog/ExportDialog';
import { CursorPagination } from '@/components/catalog/CursorPagination';
import { Button } from '@/components/ui/button';
import { useProducts, useUpdateProduct } from '@/hooks/useProducts';
import type { FilterState } from '@/components/catalog/FilterPanel';
import type { Product } from '@/types/product';
import { toast } from 'sonner';

const EMPTY_FILTERS: FilterState = {};

export default function CatalogPage() {
  const [filters, setFilters] = useState<FilterState>(EMPTY_FILTERS);
  const [isFilterOpen, setIsFilterOpen] = useState(true);
  const [cursorStack, setCursorStack] = useState<(number | undefined)[]>([undefined]);
  const [pageIndex, setPageIndex] = useState(0);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  const currentCursor = cursorStack[pageIndex];
  const { data, isLoading, isFetching, error } = useProducts({
    ...filters,
    ...(currentCursor !== undefined ? { after_id: currentCursor } : {}),
  });
  const products = data?.data ?? [];

  const updateMutation = useUpdateProduct();

  const handleFilterChange = (updates: Partial<FilterState>) => {
    setFilters((prev) => ({ ...prev, ...updates }));
    setCursorStack([undefined]);
    setPageIndex(0);
  };

  const handleClearFilters = () => {
    setFilters(EMPTY_FILTERS);
    setCursorStack([undefined]);
    setPageIndex(0);
  };

  const handleNextPage = () => {
    if (data?.has_more && data?.next_cursor != null) {
      const nextCursor = data.next_cursor;
      setCursorStack((prev) => {
        const updated = [...prev];
        updated[pageIndex + 1] = nextCursor;
        return updated;
      });
      setPageIndex((i) => i + 1);
    }
  };

  const handlePrevPage = () => {
    if (pageIndex > 0) setPageIndex((i) => i - 1);
  };

  const handleProductUpdate = (id: string, updates: Partial<Product>) => {
    const payload: Parameters<typeof updateMutation.mutate>[0]['payload'] = {};
    if (updates.isActive !== undefined) payload.status = updates.isActive ? 'active' : 'inactive';
    if (updates.costPrice !== undefined) payload.cost_price = updates.costPrice;
    if (updates.salePrice !== undefined) payload.sale_price = updates.salePrice;
    updateMutation.mutate(
      { id, payload },
      { onSuccess: () => toast.success('Producto actualizado') }
    );
  };

  if (error) {
    return (
      <MainLayout>
        <div className="flex items-center justify-center h-full">
          <p className="text-destructive">Error al cargar productos: {error.message}</p>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="flex h-full">
        <div className="flex-1 flex flex-col min-w-0">
          {/* Header */}
          <header className="flex items-center justify-between px-6 py-4 border-b border-border bg-card/50">
            <div>
              <h1 className="text-xl font-semibold">Catálogo de Productos</h1>
              <p className="text-sm text-muted-foreground mt-0.5">
                {data?.total != null
                  ? `${data.total.toLocaleString('es-ES')} productos en total`
                  : <span className="inline-block w-24 h-3.5 rounded bg-muted animate-pulse" />}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <ExportDialog />
              <Button size="sm">
                <Plus className="w-4 h-4 mr-2" />
                Nuevo Producto
              </Button>
            </div>
          </header>

          {/* Tabla — padding inferior para que la barra flotante no tape contenido */}
          <div className="flex-1 overflow-auto pb-20">
            {isLoading ? (
              <div className="flex items-center justify-center h-full">
                <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
              </div>
            ) : (
              <ProductTable
                products={products}
                selectedIds={selectedIds}
                onSelectionChange={setSelectedIds}
                onProductUpdate={handleProductUpdate}
              />
            )}
          </div>
        </div>

        {/* Panel lateral de filtros */}
        <FilterPanel
          isOpen={isFilterOpen}
          onToggle={() => setIsFilterOpen((v) => !v)}
          filters={filters}
          onFilterChange={handleFilterChange}
          onClearAll={handleClearFilters}
        />
      </div>

      <CursorPagination
        page={pageIndex}
        hasMore={data?.has_more ?? false}
        isFetching={isFetching}
        onPrev={handlePrevPage}
        onNext={handleNextPage}
      />
    </MainLayout>
  );
}
