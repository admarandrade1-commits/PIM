import { useState, useMemo } from 'react';
import { MainLayout } from '@/shared/components/layout/MainLayout';
import { Card, CardContent } from '@/shared/components/ui/card';
import { Button } from '@/shared/components/ui/button';
import { Checkbox } from '@/shared/components/ui/checkbox';
import { Ghost, EyeOff, AlertTriangle, DollarSign, Package, Loader2 } from 'lucide-react';
import { useProducts } from '@/features/catalog/hooks/useProducts';
import { toast } from 'sonner';

export default function ZombiProductsPage() {
  const { data: allProducts = [], isLoading } = useProducts();
  const zombiProducts = useMemo(() => {
    const sixMonthsAgo = new Date('2025-08-10');
    return allProducts.filter((p) => {
      const lastSale = new Date(p.lastSaleDate);
      const lastVisit = new Date(p.lastVisitDate);
      return lastSale < sixMonthsAgo && lastVisit < sixMonthsAgo;
    });
  }, [allProducts]);

  const [selected, setSelected] = useState<Set<string>>(new Set());

  const toggleSelect = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const toggleAll = () => {
    if (selected.size === zombiProducts.length) {
      setSelected(new Set());
    } else {
      setSelected(new Set(zombiProducts.map((p) => p.id)));
    }
  };

  const totalRetainedCost = zombiProducts.reduce((sum, p) => sum + p.costPrice * p.stock, 0);
  const catalogPercent = allProducts.length > 0
    ? ((zombiProducts.length / allProducts.length) * 100).toFixed(1)
    : '0.0';

  if (isLoading) {
    return (
      <MainLayout>
        <div className="flex items-center justify-center h-full">
          <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="flex flex-col h-full">
        <div className="border-b border-border px-6 py-4">
          <div className="flex items-center gap-3">
            <Ghost className="w-5 h-5 text-muted-foreground" />
            <div>
              <h1 className="text-lg font-semibold">Productos Zombi</h1>
              <p className="text-sm text-muted-foreground">Productos sin ventas ni visitas en más de 6 meses</p>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-auto p-4 space-y-4">
          <div className="grid grid-cols-3 gap-4">
            <Card>
              <CardContent className="p-4 flex items-center gap-3">
                <div className="p-2 rounded-md bg-destructive/10">
                  <AlertTriangle className="w-5 h-5 text-destructive" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{zombiProducts.length}</p>
                  <p className="text-xs text-muted-foreground">Productos zombi</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 flex items-center gap-3">
                <div className="p-2 rounded-md bg-warning/10">
                  <DollarSign className="w-5 h-5 text-warning" />
                </div>
                <div>
                  <p className="text-2xl font-bold font-data">{totalRetainedCost.toLocaleString('es-ES')}&euro;</p>
                  <p className="text-xs text-muted-foreground">Coste retenido</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 flex items-center gap-3">
                <div className="p-2 rounded-md bg-muted">
                  <Package className="w-5 h-5 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{catalogPercent}%</p>
                  <p className="text-xs text-muted-foreground">Del catálogo total</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {selected.size > 0 && (
            <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg border border-border">
              <span className="text-sm font-medium">{selected.size} seleccionados</span>
              <Button size="sm" variant="outline" className="gap-1.5" onClick={() => { toast.success(`${selected.size} productos marcados para liquidación`); setSelected(new Set()); }}>
                <DollarSign className="w-3.5 h-3.5" />
                Liquidar
              </Button>
              <Button size="sm" variant="outline" className="gap-1.5 text-destructive" onClick={() => { toast.success(`${selected.size} productos despublicados`); setSelected(new Set()); }}>
                <EyeOff className="w-3.5 h-3.5" />
                Despublicar
              </Button>
            </div>
          )}

          <div className="rounded-lg border border-border overflow-hidden">
            <table className="table-compact">
              <thead>
                <tr>
                  <th className="w-10">
                    <Checkbox checked={selected.size === zombiProducts.length && zombiProducts.length > 0} onCheckedChange={toggleAll} />
                  </th>
                  <th>Producto</th>
                  <th>SKU</th>
                  <th>Última Venta</th>
                  <th>Última Visita</th>
                  <th>Stock</th>
                  <th>Coste Retenido</th>
                </tr>
              </thead>
              <tbody>
                {zombiProducts.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="text-center py-10 text-muted-foreground">
                      No hay productos zombi. Tu catálogo está sano.
                    </td>
                  </tr>
                ) : (
                  zombiProducts.map((p) => (
                    <tr key={p.id} className="hover:bg-accent/30">
                      <td><Checkbox checked={selected.has(p.id)} onCheckedChange={() => toggleSelect(p.id)} /></td>
                      <td className="font-medium text-sm max-w-[250px] truncate">{p.name}</td>
                      <td className="font-data text-xs">{p.sku}</td>
                      <td className="text-xs">{p.lastSaleDate}</td>
                      <td className="text-xs">{p.lastVisitDate}</td>
                      <td className="font-data text-xs">{p.stock}</td>
                      <td className="font-data text-xs font-semibold">{(p.costPrice * p.stock).toLocaleString('es-ES')}&euro;</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
