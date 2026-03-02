import { useState } from 'react';
import { Search, X, SlidersHorizontal, ChevronDown, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { ProductsParams } from '@/actions/products/products-action';
import { Brand } from '@/types/brands/brands';
import { Supplier } from '@/types/suppliers/supliers';
import { Category } from '@/types/categories/categories';

export type FilterState = Omit<ProductsParams, 'page' | 'per_page'>;

interface FilterPanelProps {
  isOpen: boolean;
  onToggle: () => void;
  filters: FilterState;
  onFilterChange: (updates: Partial<FilterState>) => void;
  onClearAll: () => void;
  brands?: Brand[];
  categories?: Category[];
  suppliers?: Supplier[];
}

const inputClass =
  'w-full px-3 py-2 bg-white border border-brand-border rounded-xl text-sm text-brand-text-main placeholder:text-brand-text-muted focus:ring-1 focus:ring-brand-primary focus:border-brand-primary outline-none transition-all';

export function FilterPanel({
  isOpen,
  onToggle,
  filters,
  onFilterChange,
  onClearAll,
  brands = [],
  categories = [],
  suppliers = [],
}: FilterPanelProps) {
  const selectedBrands = Array.isArray(filters.brand)
    ? filters.brand
    : filters.brand
      ? [filters.brand]
      : [];

  const selectedCategories = Array.isArray(filters.category)
    ? filters.category
    : filters.category
      ? [filters.category]
      : [];

  const selectedStatus = Array.isArray(filters.status)
    ? filters.status
    : filters.status
      ? [filters.status]
      : [];

  const activeCount = Object.entries(filters).filter(([k, v]) => {
    if (k === 'brand') return selectedBrands.length > 0;
    if (k === 'category') return selectedCategories.length > 0;
    if (k === 'status') return selectedStatus.length > 0;
    return v !== undefined && v !== '' && v !== false;
  }).length;

  if (!isOpen) {
    return (
      <div className="flex flex-col items-center py-4 px-1.5 border-l border-brand-border bg-slate-50 shrink-0 gap-3">
        <button
          onClick={onToggle}
          className="w-8 h-8 rounded-md flex items-center justify-center text-brand-text-muted hover:bg-white hover:text-brand-primary hover:shadow-sm transition-all relative"
          title="Abrir filtros"
        >
          <SlidersHorizontal className="w-4 h-4" />
          {activeCount > 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-brand-primary text-white text-[9px] font-bold rounded-full flex items-center justify-center">
              {activeCount}
            </span>
          )}
        </button>
      </div>
    );
  }

  const brandOptions: FilterOption[] = brands.map((b) => ({ value: b.slug, label: b.name }));
  const categoryOptions: FilterOption[] = categories.map((c) => {
    const es = c.translations?.es;
    return { value: es?.slug ?? c.code, label: es?.name ?? c.code };
  });
  const supplierOptions: FilterOption[] = suppliers.map((s) => ({ value: s.code, label: s.name }));

  const handleBrandToggle = (slug: string) => {
    const next = selectedBrands.includes(slug)
      ? selectedBrands.filter((b) => b !== slug)
      : [...selectedBrands, slug];
    onFilterChange({ brand: next.length > 0 ? next : undefined });
  };

  const handleCategoryToggle = (slug: string) => {
    const next = selectedCategories.includes(slug)
      ? selectedCategories.filter((c) => c !== slug)
      : [...selectedCategories, slug];
    onFilterChange({ category: next.length > 0 ? next : undefined });
  };

  return (
    <aside className="w-80 border-l border-brand-border glass-sidebar flex flex-col z-10 shrink-0">
      {/* Header */}
      <div className="px-4 py-3 border-b border-brand-border/60 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-brand-navy">Filtros</h2>
        <div className="flex items-center gap-2">
          {activeCount > 0 && (
            <button
              onClick={onClearAll}
              className="text-xs font-medium text-brand-primary hover:underline transition-colors"
            >
              Limpiar todo
            </button>
          )}
          <button
            onClick={onToggle}
            className="w-6 h-6 rounded-md flex items-center justify-center text-brand-text-muted hover:bg-brand-sky hover:text-brand-primary transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 scrollbar-thin">
        {/* Búsqueda rápida */}
        <div className="space-y-3 border-b border-brand-border/60 pb-4">
          <label className="text-[10px] font-bold text-brand-text-main uppercase tracking-wider">Búsqueda rápida</label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-brand-text-muted" />
            </span>
            <input
              type="text"
              placeholder="Nombre, SKU o EAN..."
              value={filters.search ?? ''}
              onChange={(e) => onFilterChange({ search: e.target.value || undefined })}
              className={cn(inputClass, 'pl-10')}
            />
          </div>
        </div>

        {/* Marcas: colapsable + buscador + multi-select */}
        {brandOptions.length > 0 && (
          <CollapsibleMultiSelect
            title="Marca"
            options={brandOptions}
            selected={selectedBrands}
            onToggle={handleBrandToggle}
          />
        )}

        {/* Categorías: colapsable + buscador + multi-select */}
        {categoryOptions.length > 0 && (
          <CollapsibleMultiSelect
            title="Categoría"
            options={categoryOptions}
            selected={selectedCategories}
            onToggle={handleCategoryToggle}
          />
        )}

        {/* Proveedores como pills simples */}
        {supplierOptions.length > 0 && (
          <PillSection
            title="Proveedor"
            options={supplierOptions}
            selected={typeof filters.supplier === 'string' ? filters.supplier : undefined}
            onSelect={(v) => onFilterChange({ supplier: v })}
          />
        )}

        {/* Disponibilidad */}
        <AvailabilitySection filters={filters} onFilterChange={onFilterChange} />

        {/* Rango de precio */}
        <div className="space-y-3 border-b border-brand-border/60 pb-4">
          <label className="text-[10px] font-bold text-brand-text-main uppercase tracking-wider">Rango de precio</label>
          <div className="flex items-center gap-3">
            <div className="flex-1 relative">
              <span className="absolute inset-y-0 left-0 pl-2.5 flex items-center text-brand-text-muted text-sm">€</span>
              <input
                type="number"
                placeholder="Mín"
                value={filters.min_price ?? ''}
                onChange={(e) =>
                  onFilterChange({ min_price: e.target.value ? Number(e.target.value) : undefined })
                }
                className="w-full pl-6 pr-2 py-2 bg-white border border-brand-border rounded-lg text-sm focus:ring-1 focus:ring-brand-primary focus:border-brand-primary outline-none"
              />
            </div>
            <span className="text-brand-text-muted">–</span>
            <div className="flex-1 relative">
              <span className="absolute inset-y-0 left-0 pl-2.5 flex items-center text-brand-text-muted text-sm">€</span>
              <input
                type="number"
                placeholder="Máx"
                value={filters.max_price ?? ''}
                onChange={(e) =>
                  onFilterChange({ max_price: e.target.value ? Number(e.target.value) : undefined })
                }
                className="w-full pl-6 pr-2 py-2 bg-white border border-brand-border rounded-lg text-sm focus:ring-1 focus:ring-brand-primary focus:border-brand-primary outline-none"
              />
            </div>
          </div>
        </div>

        {/* Identificadores */}
        <div className="space-y-3">
          <label className="text-[10px] font-bold text-brand-text-main uppercase tracking-wider">Identificadores</label>
          <div className="space-y-2">
            <input
              type="text"
              placeholder="SKU exacto"
              value={filters.sku ?? ''}
              onChange={(e) => onFilterChange({ sku: e.target.value || undefined })}
              className={inputClass}
            />
            <input
              type="text"
              placeholder="EAN exacto"
              value={filters.ean ?? ''}
              onChange={(e) => onFilterChange({ ean: e.target.value || undefined })}
              className={inputClass}
            />
          </div>
        </div>
      </div>
    </aside>
  );
}

/* ── FilterOption ───────────────────────────────────────── */

interface FilterOption {
  value: string;
  label: string;
}

/* ── CollapsibleMultiSelect ─────────────────────────────── */

interface CollapsibleMultiSelectProps {
  title: string;
  options: FilterOption[];
  selected: string[];
  onToggle: (value: string) => void;
}

function CollapsibleMultiSelect({
  title,
  options,
  selected,
  onToggle,
}: CollapsibleMultiSelectProps) {
  const [open, setOpen] = useState(true);
  const [search, setSearch] = useState('');

  const labelByValue = new Map(options.map((o) => [o.value, o.label]));
  const getLabel = (value: string) => labelByValue.get(value) ?? value;

  return (
    <div className="space-y-2 border-b border-brand-border/60 pb-4">
      {/* Header colapsable */}
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between group"
      >
        <span className="text-[10px] font-bold text-brand-text-main uppercase tracking-wider">
          {title}
          {selected.length > 0 && (
            <span className="ml-2 px-1.5 py-0.5 bg-brand-primary text-white text-[9px] font-bold rounded-full">
              {selected.length}
            </span>
          )}
        </span>
        {open
          ? <ChevronDown className="w-3.5 h-3.5 text-brand-text-muted group-hover:text-brand-primary transition-colors" />
          : <ChevronRight className="w-3.5 h-3.5 text-brand-text-muted group-hover:text-brand-primary transition-colors" />
        }
      </button>

      {/* Contenido colapsable */}
      {open && (
        <div className="space-y-2">
          {/* Buscador interno */}
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none">
              <Search className="w-3.5 h-3.5 text-brand-text-muted" />
            </span>
            <input
              type="text"
              placeholder={`Buscar ${title.toLowerCase()}...`}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 bg-white border border-brand-border rounded-lg text-xs text-brand-text-main placeholder:text-brand-text-muted focus:ring-1 focus:ring-brand-primary focus:border-brand-primary outline-none"
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                className="absolute inset-y-0 right-0 pr-2.5 flex items-center text-brand-text-muted hover:text-brand-text-main"
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </div>

          {/* Pills scrollables: seleccionadas primero */}
          <div className="max-h-44 overflow-y-auto scrollbar-thin">
            {options.length === 0 && selected.filter((s) => getLabel(s).toLowerCase().includes(search.toLowerCase())).length === 0 && (
              <p className="text-xs text-brand-text-muted py-2 text-center">Sin resultados</p>
            )}
            <div className="flex flex-wrap gap-2 py-1">
              {/* Seleccionadas al principio */}
              {selected
                .filter((s) => getLabel(s).toLowerCase().includes(search.toLowerCase()))
                .map((val) => (
                  <button
                    key={val}
                    onClick={() => onToggle(val)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 bg-brand-primary text-white text-xs font-semibold rounded-full shadow-sm hover:bg-brand-primary/80 transition-colors"
                  >
                    {getLabel(val)}
                    <X className="w-3 h-3" />
                  </button>
                ))}
              {/* No seleccionadas */}
              {options
                .filter((opt) => !selected.includes(opt.value) && opt.label.toLowerCase().includes(search.toLowerCase()))
                .map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => onToggle(opt.value)}
                    className="px-3 py-1.5 bg-white border border-brand-border text-brand-text-main text-xs font-medium rounded-full hover:border-brand-primary hover:text-brand-primary transition-colors"
                  >
                    {opt.label}
                  </button>
                ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ── AvailabilitySection ────────────────────────────────── */

const ALL_AVAIL_OPTIONS = [
  { value: 'active',   label: 'Solo activos' },
  { value: 'inactive', label: 'Solo inactivos' },
  { value: 'draft',    label: 'Borradores' },
  { value: 'in_stock', label: 'Con stock' },
];

interface AvailabilitySectionProps {
  filters: FilterState;
  onFilterChange: (updates: Partial<FilterState>) => void;
}

function AvailabilitySection({ filters, onFilterChange }: AvailabilitySectionProps) {
  const [open, setOpen] = useState(true);

  const isSelected = (value: string) => {
    if (value === 'in_stock') return filters.in_stock === true;
    return filters.status === value;
  };

  const handleToggle = (value: string) => {
    if (value === 'in_stock') {
      onFilterChange({ in_stock: filters.in_stock ? undefined : true });
    } else {
      onFilterChange({ status: filters.status === value ? undefined : (value as FilterState['status']) });
    }
  };

  const selectedOptions = ALL_AVAIL_OPTIONS.filter((o) => isSelected(o.value));
  const unselectedOptions = ALL_AVAIL_OPTIONS.filter((o) => !isSelected(o.value));
  const selectedCount = selectedOptions.length;

  return (
    <div className="space-y-2 border-b border-brand-border/60 pb-4">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between group"
      >
        <span className="text-[10px] font-bold text-brand-text-main uppercase tracking-wider">
          Disponibilidad
          {selectedCount > 0 && (
            <span className="ml-2 px-1.5 py-0.5 bg-brand-primary text-white text-[9px] font-bold rounded-full">
              {selectedCount}
            </span>
          )}
        </span>
        {open
          ? <ChevronDown className="w-3.5 h-3.5 text-brand-text-muted group-hover:text-brand-primary transition-colors" />
          : <ChevronRight className="w-3.5 h-3.5 text-brand-text-muted group-hover:text-brand-primary transition-colors" />
        }
      </button>

      {open && (
        <div className="flex flex-wrap gap-2 py-1">
          {/* Seleccionadas al principio */}
          {selectedOptions.map((opt) => (
            <button
              key={opt.value}
              onClick={() => handleToggle(opt.value)}
              className="inline-flex items-center gap-1 px-2.5 py-1 bg-brand-primary text-white text-xs font-semibold rounded-full shadow-sm hover:bg-brand-primary/80 transition-colors"
            >
              {opt.label}
              <X className="w-3 h-3" />
            </button>
          ))}
          {/* No seleccionadas */}
          {unselectedOptions.map((opt) => (
            <button
              key={opt.value}
              onClick={() => handleToggle(opt.value)}
              className="px-3 py-1.5 bg-white border border-brand-border text-brand-text-main text-xs font-medium rounded-full hover:border-brand-primary hover:text-brand-primary transition-colors"
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* ── PillSection (categoría / proveedor) ────────────────── */

interface PillSectionProps {
  title: string;
  options: FilterOption[];
  selected: string | undefined;
  onSelect: (v: string | undefined) => void;
}

function PillSection({ title, options, selected, onSelect }: PillSectionProps) {
  const selectedLabel = options.find((o) => o.value === selected)?.label ?? selected;

  return (
    <div className="space-y-3">
      <label className="text-[10px] font-bold text-brand-text-main uppercase tracking-wider">{title}</label>
      <div className="flex flex-wrap gap-2">
        {selected && (
          <span className="px-3 py-1.5 bg-brand-primary text-white text-xs font-semibold rounded-full flex items-center gap-1 shadow-sm">
            {selectedLabel}
            <button onClick={() => onSelect(undefined)} className="ml-0.5 hover:opacity-70 transition-opacity">
              <X className="w-3 h-3" />
            </button>
          </span>
        )}
        {options
          .filter((opt) => opt.value !== selected)
          .map((opt) => (
            <button
              key={opt.value}
              onClick={() => onSelect(opt.value)}
              className="px-3 py-1.5 bg-white border border-brand-border text-brand-text-main text-xs font-medium rounded-full hover:border-brand-primary hover:text-brand-primary transition-colors"
            >
              {opt.label}
            </button>
          ))}
      </div>
    </div>
  );
}
