import { useState } from 'react';
import { MainLayout } from '@/shared/components/layout/MainLayout';
import { Card, CardContent } from '@/shared/components/ui/card';
import { Button } from '@/shared/components/ui/button';
import { Badge } from '@/shared/components/ui/badge';
import { Switch } from '@/shared/components/ui/switch';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/shared/components/ui/dialog';
import { Input } from '@/shared/components/ui/input';
import { Label } from '@/shared/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/shared/components/ui/select';
import { ShieldCheck, Plus, Ban, ArrowRight, Package } from 'lucide-react';
import { toast } from 'sonner';

interface ChannelRule {
  id: string;
  name: string;
  condition: {
    field: string;
    operator: string;
    value: string;
  };
  action: {
    type: 'block';
    channel: string;
  };
  isActive: boolean;
  affectedCount: number;
}

export default function ChannelRulesPage() {
  const [rules, setRules] = useState<ChannelRule[]>();
  const [dialogOpen, setDialogOpen] = useState(false);

  const toggleRule = (id: string) => {
    setRules((prev) => prev.map((r) => r.id === id ? { ...r, isActive: !r.isActive } : r));
  };

  return (
    <MainLayout>
      <div className="flex flex-col h-full">
        <div className="border-b border-border px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-muted-foreground" />
              <div>
                <h1 className="text-lg font-semibold">Reglas de Bloqueo por Canal</h1>
                <p className="text-sm text-muted-foreground">Define condiciones para bloquear automáticamente productos en canales específicos</p>
              </div>
            </div>
            <Button size="sm" className="gap-1.5" onClick={() => setDialogOpen(true)}>
              <Plus className="w-4 h-4" />
              Crear Regla
            </Button>
          </div>
        </div>

        <div className="flex-1 overflow-auto p-4">
          <div className="space-y-3">
            {rules.map((rule) => (
              <Card key={rule.id} className={!rule.isActive ? 'opacity-60' : ''}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 flex-1">
                      <Ban className="w-5 h-5 text-destructive shrink-0" />
                      <div className="flex-1">
                        <p className="text-sm font-semibold">{rule.name}</p>
                        <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                          <Badge variant="outline" className="text-[10px] font-data">
                            {rule.condition.field} {rule.condition.operator} {rule.condition.value}
                          </Badge>
                          <ArrowRight className="w-3 h-3" />
                          <Badge variant="destructive" className="text-[10px]">
                            NO enviar a {rule.action.channel}
                          </Badge>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                          <Package className="w-3.5 h-3.5" />
                          <span className="font-data">{rule.affectedCount}</span>
                          <span>afectados</span>
                        </div>
                        <Switch checked={rule.isActive} onCheckedChange={() => toggleRule(rule.id)} />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Create Rule Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Crear Nueva Regla</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Nombre de la regla</Label>
              <Input placeholder="Ej: Margen mínimo Marketplace" />
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div className="space-y-2">
                <Label className="text-xs">Campo</Label>
                <Select>
                  <SelectTrigger><SelectValue placeholder="Campo" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="margin">Margen (%)</SelectItem>
                    <SelectItem value="weight">Peso (kg)</SelectItem>
                    <SelectItem value="stock">Stock</SelectItem>
                    <SelectItem value="ean">EAN</SelectItem>
                    <SelectItem value="price">Precio</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="text-xs">Operador</Label>
                <Select>
                  <SelectTrigger><SelectValue placeholder="Op" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="<">&lt;</SelectItem>
                    <SelectItem value=">">&gt;</SelectItem>
                    <SelectItem value="=">=</SelectItem>
                    <SelectItem value="!=">≠</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="text-xs">Valor</Label>
                <Input placeholder="10%" />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Bloquear en canal</Label>
              <Select>
                <SelectTrigger><SelectValue placeholder="Seleccionar canal" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="amazon">Amazon</SelectItem>
                  <SelectItem value="google">Google Shopping</SelectItem>
                  <SelectItem value="international">Envíos Internacionales</SelectItem>
                  <SelectItem value="discoazul">DiscoAzul API</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancelar</Button>
            <Button onClick={() => { setDialogOpen(false); toast.success('Regla creada (simulación)'); }}>
              Crear Regla
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </MainLayout>
  );
}
