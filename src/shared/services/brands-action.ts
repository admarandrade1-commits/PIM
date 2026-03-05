import { pimApi } from "@/shared/api/client";
import { Brand } from "@/shared/types/brands";

export async function getBrandsAction():Promise<Brand[]> {
    const { data } = await pimApi.get('/brands');
    return data;
}