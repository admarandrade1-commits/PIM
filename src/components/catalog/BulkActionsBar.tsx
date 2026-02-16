import { Edit2, Download, Trash2, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface BulkActionsBarProps {
  selectedCount: number;
  onEdit: () => void;
  onExport: () => void;
  onDelete: () => void;
  onClear: () => void;
}

export function BulkActionsBar({
  selectedCount,
  onEdit,
  onExport,
  onDelete,
  onClear,
}: BulkActionsBarProps) {
  if (selectedCount === 0) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
      <div className="flex items-center gap-4 px-6 py-3 bg-card border border-border rounded-lg shadow-lg">
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 bg-primary text-primary-foreground text-sm font-medium rounded">
            {selectedCount}
          </span>
          <span className="text-sm text-muted-foreground">seleccionados</span>
        </div>

        <div className="w-px h-6 bg-border" />

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={onEdit}>
            <Edit2 className="w-4 h-4 mr-2" />
            Editar
          </Button>
          <Button variant="ghost" size="sm" onClick={onExport}>
            <Download className="w-4 h-4 mr-2" />
            Exportar
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={onDelete}
            className="text-destructive hover:text-destructive hover:bg-destructive/10"
          >
            <Trash2 className="w-4 h-4 mr-2" />
            Eliminar
          </Button>
        </div>

        <div className="w-px h-6 bg-border" />

        <Button variant="ghost" size="icon" onClick={onClear} className="h-8 w-8">
          <X className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
