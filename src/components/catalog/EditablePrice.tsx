import { useState, useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface EditablePriceProps {
  value: number;
  onChange?: (value: number) => void;
  className?: string;
}

export function EditablePrice({ value, onChange, className }: EditablePriceProps) {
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
          'w-full bg-transparent font-data text-sm px-1 py-0.5 border border-primary rounded-sm focus:outline-none focus:ring-1 focus:ring-primary',
          className
        )}
      />
    );
  }

  return (
    <button
      onClick={() => setIsEditing(true)}
      className={cn(
        'w-full text-left font-data text-sm px-1 py-0.5 border border-transparent hover:border-border rounded-sm transition-colors cursor-text',
        className
      )}
    >
      {value.toFixed(2)} €
    </button>
  );
}
