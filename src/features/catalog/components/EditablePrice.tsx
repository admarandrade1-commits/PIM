import { useState, useRef, useEffect } from 'react';
import { cn } from '@/shared/utils/utils';

interface EditablePriceProps {
  value: number;
  onChange?: (value: number) => void;
  readOnly?: boolean;
  className?: string;
}

export function EditablePrice({ value, onChange, readOnly, className }: EditablePriceProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(value.toFixed(2));
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  const handleBlur = () => {
    setIsEditing(false);
    const numValue = parseFloat(editValue);
    if (!isNaN(numValue) && numValue !== value) {
      onChange?.(numValue);
    } else {
      setEditValue(value.toFixed(2));
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleBlur();
    } else if (e.key === 'Escape') {
      setEditValue(value.toFixed(2));
      setIsEditing(false);
    }
  };

  if (readOnly) {
    return (
      <span className={cn('text-sm px-1 py-0.5 tabular-nums', className)}>
        {value.toFixed(2)} €
      </span>
    );
  }

  if (isEditing) {
    return (
      <input
        ref={inputRef}
        type="text"
        value={editValue}
        onChange={(e) => setEditValue(e.target.value)}
        onBlur={handleBlur}
        onKeyDown={handleKeyDown}
        className={cn(
          'w-20 bg-white text-sm px-1 py-0.5 border border-blue-500 rounded-sm focus:outline-none focus:ring-1 focus:ring-blue-500 tabular-nums',
          className
        )}
      />
    );
  }

  return (
    <button
      onClick={() => setIsEditing(true)}
      className={cn(
        'text-sm px-1 py-0.5 border border-transparent hover:border-slate-300 rounded-sm transition-colors cursor-text tabular-nums',
        className
      )}
    >
      {value.toFixed(2)} €
    </button>
  );
}
