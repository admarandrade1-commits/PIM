import { useState, useMemo } from 'react';
import { Search, Plus, Loader2 } from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { ProductTable } from '@/components/catalog/ProductTable';
import { FilterPanel } from '@/components/catalog/FilterPanel';
import { BulkActionsBar } from '@/components/catalog/BulkActionsBar';
import { ExportDialog } from '@/components/catalog/ExportDialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useProducts, useUpdateProduct } from '@/hooks/useProducts';
import type { Product } from '@/data/mockProducts';
import { toast } from 'sonner';

export default function CatalogPage() {
  const { data: products = [], isLoading, error } = useProducts();
  const updateMutation = useUpdateProduct();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [isFilterOpen, setIsFilterOpen] = useState(true);

  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedSuppliers, setSelectedSuppliers] = useState<string[]>([]);

  const availableBrands = useMemo(() => [...new Set(products.map((p) => p.brand))].sort(), [products]);
  const availableCategories = useMemo(() => [...new Set(products.map((p) => p.category))].sort(), [products]);
  const availableSuppliers = useMemo(() => [...new Set(products.map((p) => p.mainSupplier))].sort(), [products]);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesSearch =
          product.name.toLowerCase().includes(query) ||
          product.sku.toLowerCase().includes(query) ||
          product.ean.includes(query);
        if (!matchesSearch) return false;
      }
      if (selectedBrands.length > 0 && !selectedBrands.includes(product.brand)) return false;
      if (selectedCategories.length > 0 && !selectedCategories.includes(product.category)) return false;
      if (selectedSuppliers.length > 0 && !selectedSuppliers.includes(product.mainSupplier)) return false;
      return true;
    });
  }, [products, searchQuery, selectedBrands, selectedCategories, selectedSuppliers]);

  const handleProductUpdate = (id: string, updates: Partial<Product>) => {
    const apiUpdates: Record<string, unknown> = {};
    if (updates.costPrice !== undefined) apiUpdates.coste = updates.costPrice;
    if (updates.salePrice !== undefined) apiUpdates.pvp = updates.salePrice;
    if (updates.stock !== undefined) apiUpdates.stock = updates.stock;
    if (updates.name !== undefined) apiUpdates.nombre = updates.name;
    if (updates.isActive !== undefined) apiUpdates.estado = updates.isActive ? 'activo' : 'inactivo';
    if (updates.mainSupplier !== undefined) apiUpdates.proveedor = updates.mainSupplier;

    updateMutation.mutate(
      { id, updates: apiUpdates },
      { onSuccess: () => toast.success('Producto actualizado') }
    );
  };

  const handleClearFilters = () => {
    setSelectedBrands([]);
    setSelectedCategories([]);
    setSelectedSuppliers([]);
  };

  const handleBulkEdit = () => {
    toast.info(`Editando ${selectedIds.size} productos...`);
  };

  const handleBulkExport = () => {
    toast.success(`${selectedIds.size} productos exportados`);
  };

  const handleBulkDelete = () => {
    toast.error(`${selectedIds.size} productos eliminados`);
    setSelectedIds(new Set());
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
          <header className="flex items-center justify-between px-6 py-4 border-b border-border bg-card/50">
            <div>
              <h1 className="text-xl font-semibold">Catálogo de Productos</h1>
              <p className="text-sm text-muted-foreground mt-0.5">
                {filteredProducts.length} de {products.length} productos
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

          <div className="px-6 py-3 border-b border-border">
            <div className="relative max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Buscar por nombre, SKU o EAN..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 h-9"
              />
            </div>
          </div>

          <div className="flex-1 overflow-auto">
            {isLoading ? (
              <div className="flex items-center justify-center h-full">
                <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
              </div>
            ) : (
              <ProductTable
                products={filteredProducts}
                selectedIds={selectedIds}
                onSelectionChange={setSelectedIds}
                onProductUpdate={handleProductUpdate}
              />
            )}
          </div>
        </div>

        <FilterPanel
          isOpen={isFilterOpen}
          onToggle={() => setIsFilterOpen(!isFilterOpen)}
          selectedBrands={selectedBrands}
          selectedCategories={selectedCategories}
          selectedSuppliers={selectedSuppliers}
          availableBrands={availableBrands}
          availableCategories={availableCategories}
          availableSuppliers={availableSuppliers}
          onBrandChange={setSelectedBrands}
          onCategoryChange={setSelectedCategories}
          onSupplierChange={setSelectedSuppliers}
          onClearAll={handleClearFilters}
        />
      </div>

      <BulkActionsBar
        selectedCount={selectedIds.size}
        onEdit={handleBulkEdit}
        onExport={handleBulkExport}
        onDelete={handleBulkDelete}
        onClear={() => setSelectedIds(new Set())}
      />
    </MainLayout>
  );
}
