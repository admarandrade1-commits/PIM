import { useState } from 'react';
import { Plus, Download, Clock } from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { ProductTable } from '@/components/catalog/ProductTable';
import { FilterPanel } from '@/components/catalog/FilterPanel';
import { BulkActionsBar } from '@/components/catalog/BulkActionsBar';
import { PagePagination } from '@/components/catalog/PagePagination';
import { useProducts } from '@/hooks/api/useProducts';
import type { FilterState } from '@/components/catalog/FilterPanel';
import type { Product } from '@/types/products/product';
import { toast } from 'sonner';
import { useGetBrands } from '@/hooks/api/useBrands';

const EMPTY_FILTERS: FilterState = {};

export default function CatalogPage() {
  const [filters, setFilters] = useState<FilterState>(EMPTY_FILTERS);
  const [isFilterOpen, setIsFilterOpen] = useState(true);
  const [page, setPage] = useState(1);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  const { data, isLoading, isFetching, error } = useProducts({ ...filters, page });
  const products = data?.data ?? [];

  const { data: brandsData } = useGetBrands();

  // const updateMutation = useUpdateProduct();

  // const { data: categoriesData } = useCategories();
  // const { data: suppliersData } = useSuppliers();

  const brands = brandsData?.map((b) => b.name) ?? [];
  // const categories = categoriesData?.map((c) => c.name) ?? [];
  // const suppliers = suppliersData?.map((s) => s.name) ?? [];

  const handleFilterChange = (updates: Partial<FilterState>) => {
    setFilters((prev) => ({ ...prev, ...updates }));
    setPage(1);
  };

  const handleClearFilters = () => {
    setFilters(EMPTY_FILTERS);
    setPage(1);
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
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
          <p className="text-red-600">Error al cargar productos: {error.message}</p>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      {/* TopBar */}
      <header className="h-16 border-b border-brand-border flex items-center justify-between px-8 bg-white/80 backdrop-blur-md sticky top-0 z-20 shrink-0">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-bold text-brand-navy">Catálogo Maestro</h1>
          {data?.total != null && (
            <span className="px-2 py-0.5 bg-brand-sky text-brand-primary text-xs font-semibold rounded-full border border-blue-200">
              {data.total.toLocaleString('es-ES')} productos
            </span>
          )}
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center text-xs text-brand-text-muted gap-1.5">
            <Clock className="w-3.5 h-3.5" />
            <span>Sincronizado hace 2 min</span>
          </div>
          <button
            onClick={() => toast.info('Exportar (próximamente)')}
            className="px-4 py-2 rounded-lg text-sm font-semibold border border-brand-border text-brand-text-muted hover:bg-brand-sky hover:text-brand-primary transition-all flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            Exportar
          </button>
          <button className="bg-brand-primary hover:bg-brand-navy text-white px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 transition-all shadow-md shadow-blue-200">
            <Plus className="w-4 h-4" />
            Nuevo Producto
          </button>
        </div>
      </header>

      {/* Content area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Table + pagination section */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Table scroll area */}
          <div className="flex-1 overflow-y-auto relative">
            <ProductTable
              products={products}
              selectedIds={selectedIds}
              onSelectionChange={setSelectedIds}
              onProductUpdate={handleProductUpdate}
            />
          </div>

          {/* Pagination footer */}
          <PagePagination
            page={page}
            totalPages={data?.total_pages ?? 1}
            isFetching={isFetching}
            onPageChange={handlePageChange}
          />
        </div>

        {/* Filter panel */}
        <FilterPanel
          isOpen={isFilterOpen}
          onToggle={() => setIsFilterOpen((v) => !v)}
          filters={filters}
          onFilterChange={handleFilterChange}
          onClearAll={handleClearFilters}
          brands={brands}
          categories={[]}
          suppliers={[]}
        />
      </div>

      {/* Bulk actions bar */}
      <BulkActionsBar
        selectedCount={selectedIds.size}
        onEdit={() => toast.info('Edición masiva (próximamente)')}
        onClear={() => setSelectedIds(new Set())}
      />
    </MainLayout>
  );
}
