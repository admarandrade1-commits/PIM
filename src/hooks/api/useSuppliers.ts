import { getSuppliersAction } from "@/actions/suppliers/suppliers-action";
import { Supplier } from "@/types/suppliers/supliers";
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
