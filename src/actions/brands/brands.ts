import { pimApi } from "@/api/client";
import { Brand } from "@/types/brands/brands";

export async function getBrandsAction():Promise<Brand[]> {
    const { data } = await pimApi.get('/brands');
    return data;
}