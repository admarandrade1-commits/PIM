import { getBrandsAction } from "@/actions/brands/brands-action";
import { Brand } from "@/types/brands/brands";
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
