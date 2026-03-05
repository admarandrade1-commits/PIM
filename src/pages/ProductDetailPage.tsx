import { useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MainLayout } from '@/shared/components/layout/MainLayout';
import { ProductHeader } from '@/shared/components/product/ProductHeader';
import { ProductIdentity } from '@/shared/components/product/ProductIdentity';
import { ProductContent } from '@/shared/components/product/ProductContent';
import { SupplierCompetition } from '@/shared/components/product/SupplierCompetition';
import { PriceHistoryChart } from '@/shared/components/product/PriceHistoryChart';
import { RealMarginCalculator } from '@/shared/components/product/RealMarginCalculator';
import { MultiWarehouseStock } from '@/shared/components/product/MultiWarehouseStock';
import { useProduct, useUpdateProduct, useUploadMedia } from '@/shared/hooks/api/useProducts';
import { Button } from '@/shared/components/ui/button';
import { ChevronLeft, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import type { Product } from '@/shared/types/product';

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

function ProductDetailContent({ product }: { product: Product }) {
  // Estado de borrador — null significa "sin editar aún, usar datos del servidor"
  const [descriptions, setDescriptions] = useState<Product['descriptions'] | null>(null);
  const [manualOverride, setManualOverride] = useState(product.pricingMode === 'manual');
  const [selectedWinner, setSelectedWinner] = useState('');
  const [pendingImages, setPendingImages] = useState<File[]>([]);

  // Valores efectivos: draft tiene precedencia sobre los datos del servidor
  const descriptionsValue = descriptions ?? product.descriptions;
  const apiWinner = product.supplierPricing.find((sp) => sp.isWinner)?.supplier ?? '';
  const effectiveWinner = selectedWinner || apiWinner;

  const { mutateAsync: updateProduct, isPending: isUpdating } = useUpdateProduct();
  const { mutateAsync: uploadMedia, isPending: isUploading } = useUploadMedia();

  const isSaving = isUpdating || isUploading;

  const handleSaveDraft = useCallback(async () => {
    try {
      const updatePayload: Record<string, unknown> = {
        descriptions: {
          es: { title: descriptionsValue.es.title, description: descriptionsValue.es.description },
          en: { title: descriptionsValue.en.title, description: descriptionsValue.en.description },
          fr: { title: descriptionsValue.fr.title, description: descriptionsValue.fr.description },
        },
      };

      updatePayload.pricing_mode = manualOverride ? 'manual' : 'auto';
      if (manualOverride && effectiveWinner) {
        updatePayload.winner_supplier_name = effectiveWinner;
      }

      // Primero metadatos, luego imágenes (secuencial para evitar registros huérfanos si falla)
      await updateProduct({ id: product.id, payload: updatePayload });

      if (pendingImages.length > 0) {
        await uploadMedia({ id: product.id, files: pendingImages });
        setPendingImages([]);
      }

      toast.success('Borrador guardado correctamente');
    } catch (err) {
      console.error('Error saving draft:', err);
      toast.error('Error al guardar el borrador');
    }
  }, [product.id, descriptionsValue, manualOverride, effectiveWinner, pendingImages, updateProduct, uploadMedia]);

  const handlePublish = useCallback(async () => {
    try {
      await updateProduct({ id: product.id, payload: { status: 'active' } });
      toast.success('Producto publicado');
    } catch {
      toast.error('Error al publicar el producto');
    }
  }, [product.id, updateProduct]);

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
