import { useState, useCallback } from 'react'
import { MainLayout } from '@/shared/components/layout/MainLayout'
import { ProductTable } from './components/ProductTable'
import { FilterPanel } from './components/filter'
import { BulkActionsBar } from './components/BulkActionsBar'
import { PagePagination } from './components/PagePagination'
import { CatalogHeader } from './components/CatalogHeader'
import { useCatalogFilters } from './hooks/useCatalogFilters'
import { useCatalogData } from './hooks/useCatalogData'
import { useUpdateProduct } from '@/shared/hooks/api/useUpdateProduct'
import { toast } from 'sonner'
import type { ProductData } from '@/shared/types/product'

export default function CatalogPage() {
  const [isFilterOpen, setIsFilterOpen] = useState(true)
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())

  const {
    filters,
    page,
    selectedBrands,
    selectedCategories,
    activeCount,
    handleFilterChange,
    handleClearFilters,
    handleBrandToggle,
    handleCategoryToggle,
    handlePageChange,
  } = useCatalogFilters()

  const { products, brandOptions, categoryOptions, supplierOptions } = useCatalogData(filters, page)
  const { mutate: updateProduct } = useUpdateProduct()

  const data = products.data
  const productList = data?.data ?? []

  const handleToggleFilter = useCallback(() => setIsFilterOpen((v) => !v), [])

  const handleProductUpdate = useCallback((id: string, updates: Partial<ProductData>) => {
    if (updates.salePrice !== undefined) {
      updateProduct({ id, payload: { sale_price: updates.salePrice } })
    }
  }, [updateProduct])

  if (products.error) {
    return (
      <MainLayout>
        <div className="flex items-center justify-center h-full">
          <p className="text-red-600">Error al cargar productos: {products.error.message}</p>
        </div>
      </MainLayout>
    )
  }

  return (
    <MainLayout>
      <CatalogHeader total={data?.total} />

      <div className="flex flex-1 overflow-hidden">
        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto relative">
            <ProductTable
              products={productList}
              selectedIds={selectedIds}
              onSelectionChange={setSelectedIds}
              onProductUpdate={handleProductUpdate}
            />
          </div>

          <PagePagination
            page={page}
            totalPages={data?.total_pages ?? 1}
            isFetching={products.isFetching}
            onPageChange={handlePageChange}
          />
        </div>

        <FilterPanel
          isOpen={isFilterOpen}
          onToggle={handleToggleFilter}
          filters={filters}
          onFilterChange={handleFilterChange}
          onClearAll={handleClearFilters}
          activeCount={activeCount}
          brandOptions={brandOptions}
          selectedBrands={selectedBrands}
          onBrandToggle={handleBrandToggle}
          categoryOptions={categoryOptions}
          selectedCategories={selectedCategories}
          onCategoryToggle={handleCategoryToggle}
          supplierOptions={supplierOptions}
        />
      </div>

      <BulkActionsBar
        selectedCount={selectedIds.size}
        onEdit={() => toast.info('Edicion masiva (proximamente)')}
        onClear={() => setSelectedIds(new Set())}
      />
    </MainLayout>
  )
}
