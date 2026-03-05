import { GripVertical } from 'lucide-react';
import { cn } from '@/shared/utils/utils';
import type { FieldColor } from './MappingCanvas';

interface SourceFieldItemProps {
  name: string;
  sample: string;
  isMapped: boolean;
  mappedTo?: string;
  onSelect: () => void;
  isSelected: boolean;
  color?: FieldColor;
}

export function SourceFieldItem({
  name,
  sample,
  isMapped,
  mappedTo,
  onSelect,
  isSelected,
  color,
}: SourceFieldItemProps) {
  return (
    <button
      onClick={onSelect}
      className={cn(
        'w-full flex items-center gap-2 px-3 h-11 bg-white border rounded-md text-left transition-all hover:border-blue-400 hover:shadow-sm text-sm',
        isSelected && 'ring-2 ring-blue-200 border-blue-500',
        isMapped && color
          ? cn(color.border, color.bg, isSelected && cn(color.ring, 'ring-2'))
          : 'border-gray-200',
      )}
    >
      <GripVertical className="w-3 h-3 text-gray-400 shrink-0 cursor-grab" />
      <div className="flex-1 min-w-0">
        <p className="font-medium text-gray-900 truncate text-xs">{name}</p>
        <p className="text-[10px] text-gray-500 truncate">Ej: {sample}</p>
      </div>
      {isMapped && mappedTo && color && (
        <span className={cn(
          'shrink-0 px-1.5 py-0.5 text-[10px] font-medium rounded',
          color.badgeBg, color.badgeText
        )}>
          → {mappedTo}
        </span>
      )}
    </button>
  );
}
