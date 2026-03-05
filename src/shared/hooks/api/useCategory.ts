import { getCategoryAction } from "@/shared/services/category-actions";
import { Category } from "@/shared/types/categories";
import { useQuery, UseQueryResult } from "@tanstack/react-query";

export const useGetCategories = (): UseQueryResult<Category[]> => {
  return useQuery<Category[]>({
    queryKey: ["categories"],
    queryFn: async () => {
      const data = await getCategoryAction();
      return data;
    },
    staleTime: 5 * 60 * 1000,
  });
};
