import { useState } from 'react';
import { ChevronRight, X, Filter } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';

interface FilterPanelProps {
  isOpen: boolean;
  onToggle: () => void;
  selectedBrands: string[];
  selectedCategories: string[];
  selectedSuppliers: string[];
  availableBrands: string[];
  availableCategories: string[];
  availableSuppliers: string[];
  onBrandChange: (brands: string[]) => void;
  onCategoryChange: (categories: string[]) => void;
  onSupplierChange: (suppliers: string[]) => void;
  onClearAll: () => void;
}

export function FilterPanel({
  isOpen,
  onToggle,
  selectedBrands,
  selectedCategories,
  selectedSuppliers,
  availableBrands,
  availableCategories,
  availableSuppliers,
  onBrandChange,
  onCategoryChange,
  onSupplierChange,
  onClearAll,
}: FilterPanelProps) {
  const [expandedSections, setExpandedSections] = useState<Set<string>>(
    new Set(['brand', 'category', 'supplier'])
  );

  const toggleSection = (section: string) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(section)) {
      newExpanded.delete(section);
    } else {
      newExpanded.add(section);
    }
    setExpandedSections(newExpanded);
  };

  const handleBrandToggle = (brand: string) => {
    if (selectedBrands.includes(brand)) {
      onBrandChange(selectedBrands.filter((b) => b !== brand));
    } else {
      onBrandChange([...selectedBrands, brand]);
    }
  };

  const handleCategoryToggle = (category: string) => {
    if (selectedCategories.includes(category)) {
      onCategoryChange(selectedCategories.filter((c) => c !== category));
    } else {
      onCategoryChange([...selectedCategories, category]);
    }
  };

  const handleSupplierToggle = (supplier: string) => {
    if (selectedSuppliers.includes(supplier)) {
      onSupplierChange(selectedSuppliers.filter((s) => s !== supplier));
    } else {
      onSupplierChange([...selectedSuppliers, supplier]);
    }
  };

  const totalFilters =
    selectedBrands.length + selectedCategories.length + selectedSuppliers.length;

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
        {totalFilters > 0 && (
          <span className="ml-2 px-1.5 py-0.5 bg-primary text-primary-foreground text-xs rounded-full">
            {totalFilters}
          </span>
        )}
      </Button>
    );
  }

  return (
    <>
      <div className="w-64"/>
      <aside className="w-64 border-l border-border bg-card flex flex-col h-full fixed right-0">
        <div className="flex items-center justify-between p-4 border-b border-border">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4" />
            <h3 className="font-semibold text-sm">Filtros</h3>
            {totalFilters > 0 && (
              <span className="px-1.5 py-0.5 bg-primary text-primary-foreground text-xs rounded-full">
                {totalFilters}
              </span>
            )}
          </div>
          <Button variant="ghost" size="icon" onClick={onToggle} className="h-8 w-8">
            <X className="w-4 h-4" />
          </Button>
        </div>

        {totalFilters > 0 && (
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

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          <FilterSection
            title="Marca"
            isExpanded={expandedSections.has('brand')}
            onToggle={() => toggleSection('brand')}
            count={selectedBrands.length}
          >
            <div className="space-y-2 pt-2">
              {availableBrands.map((brand) => (
                <label
                  key={brand}
                  className="flex items-center gap-2 text-sm cursor-pointer hover:text-foreground text-muted-foreground"
                >
                  <Checkbox
                    checked={selectedBrands.includes(brand)}
                    onCheckedChange={() => handleBrandToggle(brand)}
                  />
                  {brand}
                </label>
              ))}
            </div>
          </FilterSection>

          <FilterSection
            title="Categoría"
            isExpanded={expandedSections.has('category')}
            onToggle={() => toggleSection('category')}
            count={selectedCategories.length}
          >
            <div className="space-y-2 pt-2">
              {availableCategories.map((category) => (
                <label
                  key={category}
                  className="flex items-center gap-2 text-sm cursor-pointer hover:text-foreground text-muted-foreground"
                >
                  <Checkbox
                    checked={selectedCategories.includes(category)}
                    onCheckedChange={() => handleCategoryToggle(category)}
                  />
                  {category}
                </label>
              ))}
            </div>
          </FilterSection>

          <FilterSection
            title="Proveedor"
            isExpanded={expandedSections.has('supplier')}
            onToggle={() => toggleSection('supplier')}
            count={selectedSuppliers.length}
          >
            <div className="space-y-2 pt-2">
              {availableSuppliers.map((supplier) => (
                <label
                  key={supplier}
                  className="flex items-center gap-2 text-sm cursor-pointer hover:text-foreground text-muted-foreground"
                >
                  <Checkbox
                    checked={selectedSuppliers.includes(supplier)}
                    onCheckedChange={() => handleSupplierToggle(supplier)}
                  />
                  {supplier}
                </label>
              ))}
            </div>
          </FilterSection>
        </div>
      </aside>
    </>
  );
}

interface FilterSectionProps {
  title: string;
  isExpanded: boolean;
  onToggle: () => void;
  count: number;
  children: React.ReactNode;
}

function FilterSection({
  title,
  isExpanded,
  onToggle,
  count,
  children,
}: FilterSectionProps) {
  return (
    <div>
      <button
        onClick={onToggle}
        className="flex items-center justify-between w-full text-sm font-medium hover:text-foreground"
      >
        <div className="flex items-center gap-2">
          <ChevronRight
            className={cn(
              'w-4 h-4 transition-transform',
              isExpanded && 'rotate-90'
            )}
          />
          {title}
        </div>
        {count > 0 && (
          <span className="px-1.5 py-0.5 bg-accent text-accent-foreground text-xs rounded">
            {count}
          </span>
        )}
      </button>
      {isExpanded && children}
    </div>
  );
}
