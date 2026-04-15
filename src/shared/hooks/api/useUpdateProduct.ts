import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateProductAction, resetSalePriceAction, type UpdateProductPayload } from '@/features/catalog/services/products-action';
import { toast } from 'sonner';

export function useUpdateProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: UpdateProductPayload }) =>
      updateProductAction(id, payload),
    onSuccess: (_data, { id }) => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
      queryClient.invalidateQueries({ queryKey: ['product', id] });
    },
    onError: () => {
      toast.error('Error al actualizar el producto');
    },
  });
}

export function useResetSalePrice() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => resetSalePriceAction(id),
    onSuccess: (_data, id) => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
      queryClient.invalidateQueries({ queryKey: ['product', id] });
      toast.success('Precio restablecido a automático');
    },
    onError: () => {
      toast.error('Error al restablecer el precio');
    },
  });
}
