import { useState } from 'react';
import { MainLayout } from '@/shared/components/layout/MainLayout';
import { Card, CardContent } from '@/shared/components/ui/card';
import { Button } from '@/shared/components/ui/button';
import { Badge } from '@/shared/components/ui/badge';
import { Input } from '@/shared/components/ui/input';
import { GitMerge, Check, X, Pencil, CheckCheck } from 'lucide-react';
import { toast } from 'sonner';

interface AttributeConflict {
  id: string;
  originalValue: string;
  supplier: string;
  productSku: string;
  suggestedMasterAttribute: string;
  normalizedValue: string;
  status: 'pending' | 'accepted' | 'ignored';
}

export default function AttributeNormalizationPage() {
  const [conflicts, setConflicts] = useState<AttributeConflict[]>();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');

  const pendingCount = conflicts.filter((c) => c.status === 'pending').length;

  const accept = (id: string) => {
    setConflicts((prev) => prev.map((c) => c.id === id ? { ...c, status: 'accepted' as const } : c));
    toast.success('Sugerencia aceptada');
  };

  const ignore = (id: string) => {
    setConflicts((prev) => prev.map((c) => c.id === id ? { ...c, status: 'ignored' as const } : c));
  };

  const startEdit = (c: AttributeConflict) => {
    setEditingId(c.id);
    setEditValue(c.normalizedValue);
  };

  const saveEdit = (id: string) => {
    setConflicts((prev) =>
      prev.map((c) => c.id === id ? { ...c, normalizedValue: editValue, status: 'accepted' as const } : c)
    );
    setEditingId(null);
    toast.success('Valor editado y aceptado');
  };

  const acceptAll = () => {
    setConflicts((prev) => prev.map((c) => c.status === 'pending' ? { ...c, status: 'accepted' as const } : c));
    toast.success(`${pendingCount} sugerencias aceptadas`);
  };

  return (
    <MainLayout>
      <div className="flex flex-col h-full">
        <div className="border-b border-border px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <GitMerge className="w-5 h-5 text-muted-foreground" />
              <div>
                <h1 className="text-lg font-semibold">Normalización de Atributos</h1>
                <p className="text-sm text-muted-foreground">Unifica atributos de diferentes proveedores bajo un esquema maestro</p>
              </div>
            </div>
            {pendingCount > 0 && (
              <Button size="sm" className="gap-1.5" onClick={acceptAll}>
                <CheckCheck className="w-4 h-4" />
                Aceptar todas ({pendingCount})
              </Button>
            )}
          </div>
        </div>

        <div className="flex-1 overflow-auto p-4">
          <div className="rounded-lg border border-border overflow-hidden">
            <table className="table-compact">
              <thead>
                <tr>
                  <th>Valor Original</th>
                  <th>Proveedor</th>
                  <th>SKU</th>
                  <th>Atributo Maestro</th>
                  <th>Valor Normalizado</th>
                  <th>Estado</th>
                  <th className="w-28">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {conflicts.map((c) => (
                  <tr key={c.id} className="hover:bg-accent/30">
                    <td className="text-sm font-medium">{c.originalValue}</td>
                    <td><Badge variant="outline" className="text-[10px]">{c.supplier}</Badge></td>
                    <td className="font-data text-xs">{c.productSku}</td>
                    <td className="font-data text-xs text-primary">{c.suggestedMasterAttribute}</td>
                    <td>
                      {editingId === c.id ? (
                        <div className="flex items-center gap-1">
                          <Input value={editValue} onChange={(e) => setEditValue(e.target.value)} className="h-7 text-xs w-24" />
                          <Button size="sm" variant="ghost" className="h-7 w-7 p-0" onClick={() => saveEdit(c.id)}>
                            <Check className="w-3 h-3" />
                          </Button>
                        </div>
                      ) : (
                        <span className="font-data text-xs">{c.normalizedValue}</span>
                      )}
                    </td>
                    <td>
                      <Badge
                        variant={c.status === 'accepted' ? 'default' : c.status === 'ignored' ? 'secondary' : 'outline'}
                        className="text-[10px]"
                      >
                        {c.status === 'accepted' ? '✓ Aceptado' : c.status === 'ignored' ? 'Ignorado' : 'Pendiente'}
                      </Badge>
                    </td>
                    <td>
                      {c.status === 'pending' && (
                        <div className="flex items-center gap-1">
                          <Button size="sm" variant="ghost" className="h-7 w-7 p-0 text-success" onClick={() => accept(c.id)} title="Aceptar">
                            <Check className="w-3.5 h-3.5" />
                          </Button>
                          <Button size="sm" variant="ghost" className="h-7 w-7 p-0" onClick={() => startEdit(c)} title="Editar">
                            <Pencil className="w-3.5 h-3.5" />
                          </Button>
                          <Button size="sm" variant="ghost" className="h-7 w-7 p-0 text-destructive" onClick={() => ignore(c.id)} title="Ignorar">
                            <X className="w-3.5 h-3.5" />
                          </Button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
