import { useState, useMemo } from 'react';
import { Search, Plus } from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { ProductTable } from '@/components/catalog/ProductTable';
import { FilterPanel } from '@/components/catalog/FilterPanel';
import { BulkActionsBar } from '@/components/catalog/BulkActionsBar';
import { ExportDialog } from '@/components/catalog/ExportDialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { mockProducts, type Product, type Supplier } from '@/data/mockProducts';
import { toast } from 'sonner';

export default function CatalogPage() {
  const [products, setProducts] = useState<Product[]>(mockProducts);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [isFilterOpen, setIsFilterOpen] = useState(true);

  // Filter states
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedSuppliers, setSelectedSuppliers] = useState<Supplier[]>([]);

  // Filter products
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesSearch =
          product.name.toLowerCase().includes(query) ||
          product.sku.toLowerCase().includes(query) ||
          product.ean.includes(query);
        if (!matchesSearch) return false;
      }

      // Brand filter
      if (selectedBrands.length > 0 && !selectedBrands.includes(product.brand)) {
        return false;
      }

      // Category filter
      if (
        selectedCategories.length > 0 &&
        !selectedCategories.includes(product.category)
      ) {
        return false;
      }

      // Supplier filter
      if (
        selectedSuppliers.length > 0 &&
        !selectedSuppliers.includes(product.mainSupplier)
      ) {
        return false;
      }

      return true;
    });
  }, [products, searchQuery, selectedBrands, selectedCategories, selectedSuppliers]);

  const handleProductUpdate = (id: string, updates: Partial<Product>) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updates } : p))
    );
    toast.success('Producto actualizado');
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
    setProducts((prev) => prev.filter((p) => !selectedIds.has(p.id)));
    setSelectedIds(new Set());
  };

  return (
    <MainLayout>
      <div className="flex h-full">
        {/* Main Content */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Header */}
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

          {/* Search Bar */}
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

          {/* Table */}
          <div className="flex-1 overflow-auto">
            <ProductTable
              products={filteredProducts}
              selectedIds={selectedIds}
              onSelectionChange={setSelectedIds}
              onProductUpdate={handleProductUpdate}
            />
          </div>
        </div>

        {/* Filter Panel */}
        <FilterPanel
          isOpen={isFilterOpen}
          onToggle={() => setIsFilterOpen(!isFilterOpen)}
          selectedBrands={selectedBrands}
          selectedCategories={selectedCategories}
          selectedSuppliers={selectedSuppliers}
          onBrandChange={setSelectedBrands}
          onCategoryChange={setSelectedCategories}
          onSupplierChange={setSelectedSuppliers}
          onClearAll={handleClearFilters}
        />
      </div>

      {/* Bulk Actions */}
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
