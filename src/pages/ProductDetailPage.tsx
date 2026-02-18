import { useParams, useNavigate } from 'react-router-dom';
import { MainLayout } from '@/components/layout/MainLayout';
import { ProductHeader } from '@/components/product/ProductHeader';
import { ProductIdentity } from '@/components/product/ProductIdentity';
import { ProductContent } from '@/components/product/ProductContent';
import { SupplierCompetition } from '@/components/product/SupplierCompetition';
import { PriceHistoryChart } from '@/components/product/PriceHistoryChart';
import { RealMarginCalculator } from '@/components/product/RealMarginCalculator';
import { MultiWarehouseStock } from '@/components/product/MultiWarehouseStock';
import { useProduct } from '@/hooks/useProducts';
import { Button } from '@/components/ui/button';
import { ChevronLeft, Loader2 } from 'lucide-react';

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

  return (
    <MainLayout>
      <div className="flex flex-col h-full">
        <ProductHeader product={product} />
        <div className="flex-1 overflow-auto">
          <div className="grid grid-cols-[1fr_2fr_1fr] gap-4 p-4 min-h-full">
            <aside className="space-y-4">
              <ProductIdentity product={product} />
              <RealMarginCalculator product={product} />
            </aside>
            <section className="space-y-4">
              <ProductContent product={product} />
              <PriceHistoryChart product={product} />
            </section>
            <aside className="space-y-4">
              <SupplierCompetition product={product} />
              <MultiWarehouseStock product={product} />
            </aside>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
