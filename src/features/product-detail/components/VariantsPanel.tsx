import { useState, useMemo, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui/card';
import { Input } from '@/shared/components/ui/input';
import { Label } from '@/shared/components/ui/label';
import { Button } from '@/shared/components/ui/button';
import { Badge } from '@/shared/components/ui/badge';
import { Layers, Tag, Loader2, Pencil, ChevronDown, ChevronUp, ImageIcon } from 'lucide-react';
import { cn } from '@/shared/utils/utils';
import { useConfirmGrouping } from '../hooks/useConfirmGrouping';
import type { ProductData, Variant, Media } from '@/shared/types/product';

interface Props {
  product: ProductData;
}

function deriveOptionKeys(variants: Variant[]): string[] {
  const keys = new Set<string>();
  for (const v of variants) {
    for (const k of Object.keys(v.options ?? {})) {
      keys.add(k);
    }
  }
  return [...keys];
}

function findMatchingVariant(
  variants: Variant[],
  selection: Record<string, string>
): Variant | undefined {
  return variants.find((v) =>
    Object.entries(selection).every(([k, val]) => v.options?.[k] === val)
  );
}

function stockLabel(stockLevel: Variant['stockLevel'], stock: number): { label: string; cls: string } {
  if (stockLevel === 'none' || stock === 0) return { label: 'Sin stock', cls: 'text-destructive' };
  if (stockLevel === 'low') return { label: `${stock} uds (bajo)`, cls: 'text-yellow-600' };
  return { label: `${stock} uds`, cls: 'text-green-600' };
}

function getVariantImages(product: ProductData, variant: Variant): Media[] {
  // Primeiro tenta imagens diretamente na variante
  if (variant.media && variant.media.length > 0) {
    return variant.media;
  }
  // Fallback: imagens do produto filtradas pelo variant_id
  return product.media.filter(
    (m) => m.variantId === variant.id || m.variantId == null
  );
}

export function VariantsPanel({ product }: Props) {
  const { variants, id: productId, name, groupKey } = product;

  const optionKeys = useMemo(() => deriveOptionKeys(variants), [variants]);

  const [selection, setSelection] = useState<Record<string, string>>(() => {
    const first = variants[0];
    return Object.fromEntries(optionKeys.map((k) => [k, first?.options?.[k] ?? '']));
  });

  const [editOpen, setEditOpen] = useState(false);
  const [groupName, setGroupName] = useState(name);

  const { mutate: confirmGrouping, isPending } = useConfirmGrouping(productId);

  const selectedVariant = useMemo(
    () => findMatchingVariant(variants, selection),
    [variants, selection]
  );

  const optionValues = useMemo(
    () =>
      Object.fromEntries(
        optionKeys.map((key) => [
          key,
          [...new Set(variants.map((v) => v.options?.[key]).filter(Boolean) as string[])],
        ])
      ),
    [optionKeys, variants]
  );

  function hasStockForValue(key: string, value: string): boolean {
    const testSelection = { ...selection, [key]: value };
    const match = findMatchingVariant(variants, testSelection);
    return match ? match.stock > 0 : false;
  }

  const handleSelect = useCallback((key: string, value: string) => {
    setSelection((prev) => ({ ...prev, [key]: value }));
  }, []);

  const handleConfirm = useCallback(() => {
    confirmGrouping({
      target_product_id: Number(productId),
      source_product_ids: [],
      group_name: groupName,
    });
  }, [confirmGrouping, productId, groupName]);

  if (variants.length === 0) return null;

  const winnerPricing = selectedVariant?.supplierPricing.find((sp) => sp.isWinner);
  const stockInfo = selectedVariant ? stockLabel(selectedVariant.stockLevel, selectedVariant.stock) : null;
  const variantImages = selectedVariant ? getVariantImages(product, selectedVariant) : [];

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center justify-between text-sm font-semibold">
          <span className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-muted-foreground" />
            Variantes
            <Badge variant="secondary" className="text-xs">{variants.length}</Badge>
          </span>
          {groupKey && (
            <span className="flex items-center gap-1 text-xs text-muted-foreground font-normal">
              <Tag className="w-3 h-3" />
              {groupKey}
            </span>
          )}
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-5">
        {/* Selectores estilo ecommerce */}
        {optionKeys.map((key) => (
          <div key={key} className="space-y-2">
            <div className="flex items-baseline gap-2">
              <span className="text-xs font-medium capitalize text-muted-foreground">{key}</span>
              {selection[key] && (
                <span className="text-xs font-semibold">{selection[key]}</span>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              {optionValues[key]?.map((value) => {
                const isSelected = selection[key] === value;
                const inStock = hasStockForValue(key, value);
                return (
                  <button
                    key={value}
                    onClick={() => handleSelect(key, value)}
                    className={cn(
                      'relative px-3 py-1.5 rounded-md border text-xs font-medium transition-all',
                      isSelected
                        ? 'border-foreground bg-foreground text-background'
                        : inStock
                        ? 'border-border bg-card hover:border-foreground/50 hover:bg-accent/30'
                        : 'border-border bg-card text-muted-foreground opacity-50 cursor-not-allowed'
                    )}
                    disabled={!inStock && !isSelected}
                  >
                    {value}
                  </button>
                );
              })}
            </div>
          </div>
        ))}

        {/* Info da variante selecionada */}
        {selectedVariant && (
          <div className="rounded-lg border border-border bg-muted/30 p-3 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Precio coste (ganador)</span>
              <span className="text-sm font-semibold font-data">
                {winnerPricing ? `${winnerPricing.cost.toFixed(2)} €` : '—'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">PVP</span>
              <span className="text-sm font-semibold font-data">
                {winnerPricing?.price != null ? `${winnerPricing.price.toFixed(2)} €` : '—'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Stock</span>
              <span className={cn('text-xs font-semibold', stockInfo?.cls)}>
                {stockInfo?.label}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">EAN</span>
              <span className="text-xs font-mono text-muted-foreground">{selectedVariant.ean}</span>
            </div>
          </div>
        )}

        {/* Imagens da variante */}
        {selectedVariant && (
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <ImageIcon className="w-3.5 h-3.5 text-muted-foreground" />
              <span className="text-xs font-medium text-muted-foreground">
                Imagens da variante
              </span>
              {variantImages.length > 0 && (
                <Badge variant="secondary" className="text-xs">{variantImages.length}</Badge>
              )}
            </div>
            {variantImages.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {variantImages.map((img) => (
                  <div
                    key={img.id}
                    className={cn(
                      'relative w-16 h-16 rounded-md border overflow-hidden bg-muted',
                      img.isCover && 'ring-2 ring-foreground ring-offset-1'
                    )}
                  >
                    <img
                      src={img.url}
                      alt={img.fileName}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = 'none';
                      }}
                    />
                    {img.isCover && (
                      <span className="absolute bottom-0 left-0 right-0 text-center text-[9px] bg-foreground text-background py-0.5">
                        capa
                      </span>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-muted-foreground italic">Sem imagens para esta variante</p>
            )}
          </div>
        )}

        {/* Renombrar grupo — colapsable */}
        <div className="border-t pt-3">
          <button
            onClick={() => setEditOpen((v) => !v)}
            className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors w-full"
          >
            <Pencil className="w-3 h-3" />
            Renombrar grupo
            {editOpen ? <ChevronUp className="w-3 h-3 ml-auto" /> : <ChevronDown className="w-3 h-3 ml-auto" />}
          </button>

          {editOpen && (
            <div className="mt-3 space-y-3">
              <div className="space-y-1.5">
                <Label htmlFor="group-name" className="text-xs text-muted-foreground">
                  Nombre del grupo
                </Label>
                <Input
                  id="group-name"
                  value={groupName}
                  onChange={(e) => setGroupName(e.target.value)}
                  placeholder="Nombre del grupo de variantes"
                  className="h-8 text-sm"
                />
              </div>

              <Button
                size="sm"
                className="w-full"
                onClick={handleConfirm}
                disabled={isPending || !groupName.trim()}
              >
                {isPending ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 mr-2 animate-spin" />
                    Guardando…
                  </>
                ) : (
                  'Confirmar agrupamiento'
                )}
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
