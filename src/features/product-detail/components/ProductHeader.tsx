import { useNavigate } from 'react-router-dom';
import { ChevronRight, Save, Send, Loader2 } from 'lucide-react';
import { Button } from '@/shared/components/ui/button';
import { Badge } from '@/shared/components/ui/badge';
import type { ProductData as Product } from '@/shared/types/product';

interface ProductHeaderProps {
  product: Product;
  onSaveDraft: () => void;
  onPublish: () => void;
  isSaving: boolean;
  pendingImagesCount: number;
}

export function ProductHeader({
  product,
  onSaveDraft,
  onPublish,
  isSaving,
  pendingImagesCount,
}: ProductHeaderProps) {
  const navigate = useNavigate();

  return (
    <header className="flex items-center justify-between px-6 py-3 border-b border-border bg-card/50">
      {/* Breadcrumbs */}
      <div className="flex items-center gap-1.5 text-sm">
        <button
          onClick={() => navigate('/')}
          className="text-muted-foreground hover:text-foreground transition-colors"
        >
          Catálogo
        </button>
        <ChevronRight className="w-3.5 h-3.5 text-muted-foreground" />
        <span className="text-muted-foreground">{product.category}</span>
        <ChevronRight className="w-3.5 h-3.5 text-muted-foreground" />
        <span className="font-medium text-foreground truncate max-w-[300px]">
          {product.name}
        </span>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3">
        <Badge
          variant={product.isActive ? 'default' : 'secondary'}
          className={
            product.isActive
              ? 'bg-success/15 text-success border border-success/30'
              : 'bg-muted text-muted-foreground'
          }
        >
          {product.isActive ? 'Ready' : 'Draft'}
        </Badge>

        {pendingImagesCount > 0 && (
          <span className="text-xs text-muted-foreground">
            {pendingImagesCount} imagen{pendingImagesCount !== 1 ? 'es' : ''} pendiente{pendingImagesCount !== 1 ? 's' : ''}
          </span>
        )}

        <Button
          variant="outline"
          size="sm"
          onClick={onSaveDraft}
          disabled={isSaving}
        >
          {isSaving ? (
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
          ) : (
            <Save className="w-4 h-4 mr-2" />
          )}
          Guardar Borrador
        </Button>
        <Button
          size="sm"
          onClick={onPublish}
          disabled={isSaving}
        >
          <Send className="w-4 h-4 mr-2" />
          Publicar
        </Button>
      </div>
    </header>
  );
}
