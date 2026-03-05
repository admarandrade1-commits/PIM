import { getSuppliersAction } from "@/shared/services/suppliers-action";
import { Supplier } from "@/shared/types/suppliers";
import { useQuery, UseQueryResult } from "@tanstack/react-query";

export const useGetSuppliers = (): UseQueryResult<Supplier[]> => {
  return useQuery<Supplier[]>({
    queryKey: ["suppliers"],
    queryFn: async () => {
      const data = await getSuppliersAction();
      return data;
    },
    staleTime: 5 * 60 * 1000,
  });
};
