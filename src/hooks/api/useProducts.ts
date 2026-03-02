import {
  useQuery,
  useMutation,
  useQueryClient,
  keepPreviousData,
  UseQueryResult,
} from "@tanstack/react-query";
import { getProductsAction } from "@/actions/products/products";
import type { ProductsParams } from "@/actions/products/products";
import { GetProductsResponse } from "@/types/products/product";

export function useProducts(params: ProductsParams = {}):UseQueryResult<GetProductsResponse> {
  return useQuery({
    queryKey: ["products", params],
    queryFn: async () => {
      const data = await getProductsAction(params);
      return data;
    },
    placeholderData: keepPreviousData,
  });
}

// export function useProduct(id: string) {
//   return useQuery({
//     queryKey: ['products', id],
//     queryFn: () => fetchProduct(id),
//     enabled: !!id,
//   });
// }

// export function useUpdateProduct() {
//   const queryClient = useQueryClient();
//   return useMutation({
//     mutationFn: ({ id, payload }: { id: string; payload: UpdateProductPayload }) =>
//       updateProduct(id, payload),
//     onSuccess: (data) => {
//       queryClient.invalidateQueries({ queryKey: ['products'] });
//       queryClient.invalidateQueries({ queryKey: ['products', data.id] });
//     },
//   });
// }

// export function useUploadMedia() {
//   const queryClient = useQueryClient();
//   return useMutation({
//     mutationFn: ({ id, files }: { id: string; files: File[] }) =>
//       uploadProductMedia(id, files),
//     onSuccess: (_data, variables) => {
//       queryClient.invalidateQueries({ queryKey: ['products', variables.id] });
//     },
//   });
// }

// export function useSetMediaCover() {
//   const queryClient = useQueryClient();
//   return useMutation({
//     mutationFn: ({ productId, mediaId }: { productId: string; mediaId: number }) =>
//       setProductMediaCover(productId, mediaId),
//     onSuccess: (_data, variables) => {
//       queryClient.invalidateQueries({ queryKey: ['products', variables.productId] });
//     },
//   });
// }

// export function usePriceHistory(id: string) {
//   return useQuery({
//     queryKey: ['priceHistory', id],
//     queryFn: () => getProductPriceHistory(id),
//     staleTime: 5 * 60 * 1000,
//   });
// }

// export function useBrands() {
//   return useQuery({
//     queryKey: ['brands'],
//     queryFn: fetchBrands,
//     staleTime: 10 * 60 * 1000,
//   });
// }

// export function useCategories() {
//   return useQuery({
//     queryKey: ['categories'],
//     queryFn: fetchCategories,
//     staleTime: 10 * 60 * 1000,
//   });
// }

// export function useSuppliers() {
//   return useQuery({
//     queryKey: ['suppliers'],
//     queryFn: fetchSuppliers,
//     staleTime: 10 * 60 * 1000,
//   });
// }

// export function useSimilarProducts(id: string) {
//   return useQuery({
//     queryKey: ['products', id, 'similar'],
//     queryFn: () => fetchSimilarProducts(id),
//     enabled: !!id,
//   });
// }

// export function useMergeProducts() {
//   const queryClient = useQueryClient();
//   return useMutation({
//     mutationFn: ({ sourceId, targetId }: { sourceId: string; targetId: string }) =>
//       mergeProducts(sourceId, targetId),
//     onSuccess: () => {
//       queryClient.invalidateQueries({ queryKey: ['products'] });
//     },
//   });
// }
