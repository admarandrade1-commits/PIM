import { useQuery } from "@tanstack/react-query";
import { getProductByIdAction } from "../services/products-action";
import type { ProductData } from "@/shared/types/product";

export function useProduct(id: string) {
  return useQuery<ProductData>({
    queryKey: ["product", id],
    queryFn: () => getProductByIdAction(id),
    enabled: !!id,
  });
}
