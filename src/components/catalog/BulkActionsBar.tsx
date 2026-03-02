import { Edit2, X } from 'lucide-react';

interface BulkActionsBarProps {
  selectedCount: number;
  onEdit: () => void;
  onClear: () => void;
}

export function BulkActionsBar({
  selectedCount,
  onEdit,
  onClear,
}: BulkActionsBarProps) {
  if (selectedCount === 0) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-slate-800 text-white pl-4 pr-1 py-1 rounded-full shadow-2xl flex items-center gap-4 z-40 border border-slate-700">
      <div className="flex items-center gap-3 text-xs font-medium whitespace-nowrap">
        <span>
          Seleccionados: <span className="text-blue-300">{selectedCount} productos</span>
        </span>
      </div>
      <div className="flex gap-1">
        <button
          onClick={onClear}
          className="px-3 py-1.5 hover:bg-slate-700 rounded-full text-xs font-semibold transition-colors"
        >
          Deseleccionar
        </button>
        <button
          onClick={onEdit}
          className="px-4 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-full text-xs font-bold transition-colors shadow-sm"
        >
          Edición masiva
        </button>
      </div>
    </div>
  );
}
