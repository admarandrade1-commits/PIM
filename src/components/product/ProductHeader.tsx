import { useNavigate } from 'react-router-dom';
import { ChevronRight, Save, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { Product } from '@/data/mockProducts';
import { toast } from 'sonner';

interface ProductHeaderProps {
  product: Product;
}

export function ProductHeader({ product }: ProductHeaderProps) {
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
        <Button
          variant="outline"
          size="sm"
          onClick={() => toast.info('Borrador guardado')}
        >
          <Save className="w-4 h-4 mr-2" />
          Guardar Borrador
        </Button>
        <Button
          size="sm"
          onClick={() => toast.success('Producto publicado')}
        >
          <Send className="w-4 h-4 mr-2" />
          Publicar
        </Button>
      </div>
    </header>
  );
}
