import { getBrandsAction } from "@/shared/services/brands-action";
import { Brand } from "@/shared/types/brands";
import { useQuery, UseQueryResult } from "@tanstack/react-query";

export const useGetBrands = (): UseQueryResult<Brand[]> => {
  return useQuery<Brand[]>({
    queryKey: ["brands"],
    queryFn: async () => {
      const data = await getBrandsAction();
      return data;
    },
    staleTime: 5 * 60 * 1000,
  });
};
