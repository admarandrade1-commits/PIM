import { pimApi } from "@/shared/api/client";
import { Supplier } from "@/shared/types/suppliers";

export async function getSuppliersAction():Promise<Supplier[]> {
    const { data } = await pimApi.get('/suppliers');
    return data;
}