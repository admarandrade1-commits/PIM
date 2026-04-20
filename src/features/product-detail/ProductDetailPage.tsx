import { useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MainLayout } from '@/shared/components/layout/MainLayout';
import { ProductHeader } from './components/ProductHeader';
import { ProductIdentity } from './components/ProductIdentity';
import { ProductContent } from './components/ProductContent';
import { SupplierCompetition } from './components/SupplierCompetition';
import { PriceHistoryChart } from './components/PriceHistoryChart';
import { RealMarginCalculator } from './components/RealMarginCalculator';
import { MultiWarehouseStock } from './components/MultiWarehouseStock';
import { VariantsPanel } from './components/VariantsPanel';
import { SalePriceCard } from './components/SalePriceCard';
import { useProduct } from '@/features/catalog/hooks/useProduct';
import { updateProductAction } from '@/features/catalog/services/products-action';
// import { useUpdateProduct, useUploadMedia } from '@/features/product-detail/hooks';
import { Button } from '@/shared/components/ui/button';
import { ChevronLeft, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import type { ProductData } from '@/shared/types/product';

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: product, isLoading, error } = useProduct(id!);

  if (isLoading) {
    return (
      <MainLayout>
        <div className="flex items-center justify-center h-full">
          <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
        </div>
      </MainLayout>
    );
  }

  if (error || !product) {
    return (
      <MainLayout>
        <div className="flex flex-col items-center justify-center h-full">
          <h1 className="text-xl font-semibold">Producto no encontrado</h1>
          <Button variant="ghost" onClick={() => navigate('/')} className="mt-4">
            <ChevronLeft className="w-4 h-4 mr-2" />
            Volver al catálogo
          </Button>
        </div>
      </MainLayout>
    );
  }

  return <ProductDetailContent product={product} />;
}

function ProductDetailContent({ product }: { product: ProductData }) {
  // Estado de borrador — null significa "sin editar aún, usar datos del servidor"
  const [descriptions, setDescriptions] = useState<ProductData['descriptions'] | null>(null);
  const [manualOverride, setManualOverride] = useState(product.pricingMode === 'manual');
  const [selectedWinner, setSelectedWinner] = useState('');
  const [pendingImages, setPendingImages] = useState<File[]>([]);

  // Valores efectivos: draft tiene precedencia sobre los datos del servidor
  // Normalizar fallback para idiomas opcionales (backend puede no enviar en/fr)
  const emptyLang = { title: '', description: '' };
  const normalizedDescriptions = {
    es: product.descriptions.es,
    en: product.descriptions.en ?? emptyLang,
    fr: product.descriptions.fr ?? emptyLang,
  };
  const descriptionsValue = descriptions ?? normalizedDescriptions;
  const apiWinner = product.supplierPricing.find((sp) => sp.isWinner)?.supplier ?? '';
  const effectiveWinner = selectedWinner || apiWinner;

  const [isSaving, setIsSaving] = useState(false);

  const handleSaveDraft = useCallback(async () => {
    if (descriptions === null) {
      toast.info('No hay cambios que guardar');
      return;
    }
    // Solo enviar idiomas que difieren del dato original del servidor
    type LangEntry = { title?: string; description?: string };
    const changedDescriptions: Record<string, LangEntry> = {};
    for (const lang of ['es', 'en', 'fr'] as const) {
      const original = product.descriptions[lang as keyof typeof product.descriptions];
      const draft = descriptions[lang as keyof typeof descriptions];
      if (
        draft.title !== (original?.title ?? '') ||
        draft.description !== (original?.description ?? '')
      ) {
        changedDescriptions[lang] = draft;
      }
    }
    if (Object.keys(changedDescriptions).length === 0) {
      toast.info('No hay cambios que guardar');
      return;
    }
    setIsSaving(true);
    try {
      await updateProductAction(product.id, { descriptions: changedDescriptions });
      toast.success('Borrador guardado');
    } catch {
      toast.error('Error al guardar el borrador');
    } finally {
      setIsSaving(false);
    }
  }, [descriptions, product.id, product.descriptions]);

  const handlePublish = useCallback(async () => {
    // TODO: Implementar publish
    toast.info('Publicar no implementado aún');
  }, []);

  const handleManualOverrideChange = useCallback(
    (value: boolean) => {
      setManualOverride(value);
      if (!value) {
        // Al desactivar el override manual, seleccionar automáticamente el proveedor de menor coste
        const cheapest = product.supplierPricing.reduce<typeof product.supplierPricing[number] | null>(
          (best, sp) => (best === null || sp.cost < best.cost ? sp : best),
          null
        );
        if (cheapest) {
          setSelectedWinner(cheapest.supplier);
        }
      }
    },
    [product]
  );

  const handleAddImages = useCallback((files: File[]) => {
    setPendingImages((prev) => [...prev, ...files]);
  }, []);

  return (
    <MainLayout>
      <div className="flex flex-col h-full">
        <ProductHeader
          product={product}
          onSaveDraft={handleSaveDraft}
          onPublish={handlePublish}
          isSaving={isSaving}
          pendingImagesCount={pendingImages.length}
        />
        <div className="flex-1 overflow-auto">
          <div className="grid grid-cols-[1fr_2fr_1fr] gap-4 p-4 min-h-full">
            <aside className="space-y-4">
              <ProductIdentity product={product} />
              <SalePriceCard product={product} />
              <VariantsPanel product={product} />
              <RealMarginCalculator product={product} />
            </aside>
            <section className="space-y-4">
              <ProductContent
                product={product}
                descriptions={descriptionsValue}
                onDescriptionsChange={setDescriptions}
                pendingImages={pendingImages}
                onAddImages={handleAddImages}
              />
              <PriceHistoryChart product={product} />
            </section>
            <aside className="space-y-4">
              <SupplierCompetition
                product={product}
                manualOverride={manualOverride}
                selectedWinner={effectiveWinner}
                onManualOverrideChange={handleManualOverrideChange}
                onWinnerChange={setSelectedWinner}
              />
              <MultiWarehouseStock product={product} />
            </aside>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
