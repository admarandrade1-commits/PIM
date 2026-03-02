import { pimApi } from "@/api/client";
import { Category } from "@/types/categories/categories";

export async function getCategoryAction():Promise<Category[]> {
    const { data } = await pimApi.get('/categories');
    return data;
}