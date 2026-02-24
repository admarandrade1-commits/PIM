import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  fetchProducts,
  fetchProduct,
  updateProduct,
  uploadProductMedia,
  setProductMediaCover,
  getProductPriceHistory,
} from '@/actions/products';
import type { ProductsParams, UpdateProductPayload } from '@/actions/products';


export function useProducts(params: ProductsParams = {}) {
  return useQuery({
    queryKey: ['products', params],
    queryFn: () => fetchProducts(params),
  });
}


export function useProduct(id: string) {
  return useQuery({
    queryKey: ['products', id],
    queryFn: () => fetchProduct(id),
    enabled: !!id,
  });
}


export function useUpdateProduct() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: UpdateProductPayload }) =>
      updateProduct(id, payload),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
      queryClient.invalidateQueries({ queryKey: ['products', data.id] });
    },
  });
}


export function useUploadMedia() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, files }: { id: string; files: File[] }) =>
      uploadProductMedia(id, files),
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: ['products', variables.id] });
    },
  });
}

export function useSetMediaCover() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ productId, mediaId }: { productId: string; mediaId: number }) =>
      setProductMediaCover(productId, mediaId),
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: ['products', variables.productId] });
    },
  });
}


export function usePriceHistory(id: string) {
  return useQuery({
    queryKey: ['priceHistory', id],
    queryFn: () => getProductPriceHistory(id),
    staleTime: 5 * 60 * 1000,
  });
}
