import { useState } from 'react';
import { MainLayout } from '@/shared/components/layout/MainLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui/card';
import { Button } from '@/shared/components/ui/button';
import { Badge } from '@/shared/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/shared/components/ui/dialog';
import { Input } from '@/shared/components/ui/input';
import { Label } from '@/shared/components/ui/label';
import { Layers, Plus, Package, AlertTriangle } from 'lucide-react';
import { toast } from 'sonner';

interface BundleComponent {
  productId: string;
  productName: string;
  sku: string;
  stock: number;
  costPrice: number;
}
interface Bundle {
  id: string;
  name: string;
  sku: string;
  bundlePrice: number;
  components: BundleComponent[];
  isActive: boolean;
}

export default function BundlesPage() {
  const [bundles, setBundles] = useState<Bundle[]>();
  const [dialogOpen, setDialogOpen] = useState(false);

  const getMinStock = (bundle: Bundle) => Math.min(...bundle.components.map((c) => c.stock));
  const getTotalCost = (bundle: Bundle) => bundle.components.reduce((sum, c) => sum + c.costPrice, 0);

  return (
    <MainLayout>
      <div className="flex flex-col h-full">
        <div className="border-b border-border px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Layers className="w-5 h-5 text-muted-foreground" />
              <div>
                <h1 className="text-lg font-semibold">Kits y Bundles</h1>
                <p className="text-sm text-muted-foreground">Crea productos virtuales combinando productos individuales</p>
              </div>
            </div>
            <Button size="sm" className="gap-1.5" onClick={() => setDialogOpen(true)}>
              <Plus className="w-4 h-4" />
              Crear Bundle
            </Button>
          </div>
        </div>

        <div className="flex-1 overflow-auto p-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
            {bundles.map((bundle) => {
              const minStock = getMinStock(bundle);
              const totalCost = getTotalCost(bundle);
              const margin = ((bundle.bundlePrice - totalCost) / bundle.bundlePrice * 100);

              return (
                <Card key={bundle.id} className={!bundle.isActive ? 'opacity-60' : ''}>
                  <CardHeader className="pb-2">
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-sm font-semibold">{bundle.name}</CardTitle>
                        <p className="font-data text-xs text-muted-foreground mt-0.5">{bundle.sku}</p>
                      </div>
                      <Badge variant={bundle.isActive ? 'default' : 'secondary'} className="text-[10px]">
                        {bundle.isActive ? 'Activo' : 'Inactivo'}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {/* Components */}
                    <div className="space-y-2">
                      {bundle.components.map((comp) => (
                        <div key={comp.productId} className="flex items-center justify-between text-xs p-2 rounded-md bg-muted/50 border border-border">
                          <div className="flex items-center gap-2 flex-1 min-w-0">
                            <Package className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                            <span className="truncate">{comp.productName}</span>
                          </div>
                          <div className="flex items-center gap-2 shrink-0 ml-2">
                            {comp.stock < 5 && <AlertTriangle className="w-3 h-3 text-warning" />}
                            <span className="font-data">{comp.stock} uds</span>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Summary */}
                    <div className="border-t border-border pt-2 grid grid-cols-3 gap-2 text-xs">
                      <div>
                        <p className="text-muted-foreground">Precio</p>
                        <p className="font-data font-bold">{bundle.bundlePrice.toFixed(2)}€</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Stock Disp.</p>
                        <p className={`font-data font-bold ${minStock < 5 ? 'text-warning' : ''}`}>{minStock}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Margen</p>
                        <p className={`font-data font-bold ${margin < 5 ? 'text-destructive' : 'text-success'}`}>{margin.toFixed(1)}%</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>

      {/* Create Bundle Dialog (simplified mock) */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Crear Nuevo Bundle</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Nombre del Bundle</Label>
              <Input placeholder="Ej: Pack Gaming Completo" />
            </div>
            <div className="space-y-2">
              <Label>SKU del Bundle</Label>
              <Input placeholder="Ej: BUNDLE-GAMING-01" />
            </div>
            <div className="space-y-2">
              <Label>Precio del Bundle (€)</Label>
              <Input type="number" placeholder="0.00" />
            </div>
            <p className="text-xs text-muted-foreground">
              La selección de productos componentes estará disponible con la integración de backend.
            </p>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancelar</Button>
            <Button onClick={() => { setDialogOpen(false); toast.success('Bundle creado (simulación)'); }}>
              Crear Bundle
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </MainLayout>
  );
}
