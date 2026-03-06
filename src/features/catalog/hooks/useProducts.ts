import {
  useQuery,
  keepPreviousData,
  UseQueryResult,
} from "@tanstack/react-query";
import { getProductsAction } from "../services/products-action";
import type { ProductsParams } from "../services/products-action";
import { GetProductsResponse } from "@/shared/types/product";

export function useProducts(params: ProductsParams = {}): UseQueryResult<GetProductsResponse> {
  return useQuery({
    queryKey: ["products", params],
    queryFn: async () => {
      const data = await getProductsAction(params);
      return data;
    },
    placeholderData: keepPreviousData,
  });
}
