import { useMutation, useQueryClient } from '@tanstack/react-query';
import { confirmGroupingAction, type ConfirmGroupingPayload } from '../services/grouping-action';
import { toast } from 'sonner';

export function useConfirmGrouping(productId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: ConfirmGroupingPayload) => confirmGroupingAction(payload),
    onSuccess: (data) => {
      toast.success(`Agrupamiento confirmado: "${data.group_name}" con ${data.variants_count} variantes`);
      queryClient.invalidateQueries({ queryKey: ['product', productId] });
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });
}
