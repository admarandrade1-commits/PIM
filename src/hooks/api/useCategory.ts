import { getCategoryAction } from "@/actions/category/category-actions";
import { Category } from "@/types/categories/categories";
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
