import { cn } from '@/shared/utils/utils';
import { Database, X, AlertCircle } from 'lucide-react';
import type { FieldColor } from './MappingCanvas';

interface TargetFieldSlotProps {
  name: string;
  label: string;
  isRequired: boolean;
  mappedSource?: string;
  onAccept: () => void;
  onClear: () => void;
  isReceiving: boolean;
  color: FieldColor;
}

export function TargetFieldSlot({
  label,
  isRequired,
  mappedSource,
  onAccept,
  onClear,
  isReceiving,
  color,
}: TargetFieldSlotProps) {
  const isMapped = !!mappedSource;
  const hasError = isRequired && !isMapped;

  return (
    <div
      onClick={!isMapped ? onAccept : undefined}
      className={cn(
        'flex items-center gap-2 px-3 h-11 border rounded-md transition-all text-sm',
        color.bg, color.border,
        !isMapped && 'border-dashed cursor-pointer hover:shadow-sm',
        isMapped && 'border-solid',
        isReceiving && !isMapped && 'ring-2 ring-blue-200',
        hasError && !isReceiving && 'border-red-300 bg-red-50'
      )}
    >
      <Database className={cn(
        'w-3.5 h-3.5 shrink-0',
        isMapped ? color.text : hasError ? 'text-red-400' : color.text
      )} />

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1">
          <p className={cn(
            'font-medium text-xs',
            hasError ? 'text-red-700' : color.text
          )}>
            {label}
          </p>
          {isRequired && (
            <span className="text-[10px] text-red-500 font-medium">*</span>
          )}
        </div>

        {isMapped ? (
          <p className={cn('text-[10px] font-medium truncate', color.text)}>
            ← {mappedSource}
          </p>
        ) : (
          <p className={cn(
            'text-[10px]',
            hasError ? 'text-red-500' : 'text-gray-400'
          )}>
            {hasError ? 'Campo requerido' : 'Haz clic para asignar'}
          </p>
        )}
      </div>

      {isMapped && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onClear();
          }}
          className={cn('p-0.5 rounded transition-colors', `hover:${color.badgeBg}`)}
        >
          <X className={cn('w-3 h-3', color.text)} />
        </button>
      )}

      {hasError && !isMapped && (
        <AlertCircle className="w-3.5 h-3.5 text-red-500 shrink-0" />
      )}
    </div>
  );
}
