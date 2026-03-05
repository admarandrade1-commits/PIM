import { pimApi } from "@/shared/api/client";
import { Category } from "@/shared/types/categories";

export async function getCategoryAction():Promise<Category[]> {
    const { data } = await pimApi.get('/categories');
    return data;
}