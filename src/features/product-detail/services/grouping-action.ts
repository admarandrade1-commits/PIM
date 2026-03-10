import { pimApi } from '@/shared/api/client';

export interface ConfirmGroupingPayload {
  target_product_id: number;
  source_product_ids: number[];
  group_name: string;
  variant_options?: Record<string, Record<string, string>>;
}

export interface ConfirmGroupingResponse {
  product_id: number;
  group_name: string;
  variants_count: number;
  deleted_product_ids: number[];
}

export async function confirmGroupingAction(payload: ConfirmGroupingPayload): Promise<ConfirmGroupingResponse> {
  try {
    const { data } = await pimApi.post<ConfirmGroupingResponse>('/products/confirm-grouping', payload);
    return data;
  } catch (error) {
    console.error('Error confirming grouping:', error);
    throw new Error('No se pudo confirmar el agrupamiento');
  }
}
